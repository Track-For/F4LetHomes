// Confirma na Stays um pagamento aprovado no Mercado Pago.
// Pode ser chamado várias vezes para o mesmo pagamento (webhook, consulta do navegador, resposta do cartão,
// abertura da página): o resultado é sempre um único recebimento na reserva.
//
// Regra (relatório do Lucio, 25/12/2026): "confirmado" só depois de LER o lançamento de volta na Stays.
// Se o lançamento falhar, a função lança erro: o webhook responde 500 e o Mercado Pago tenta de novo.

import { mp } from './mp.js';
import { stays } from './stays.js';
import { todayBR } from './http.js';

// Estados em que a reserva ainda existe e pode receber o pagamento (os mesmos de lib/stays.js).
export const OPEN = ['reserved', 'booked', 'contract'];

const tag = (paymentId) => `MP ${paymentId}`;
const DISCOUNT = 'Desconto Pix';
const isOurs = (x, paymentId) => new RegExp(`\\bMP ${paymentId}\\b`).test(`${x?.name || ''} ${x?.desc || ''}`);
const isDiscount = (x) => String(x?.name || '').startsWith(DISCOUNT);

const round2 = (n) => Math.round(n * 100) / 100;
const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// Quanto entrou e quanto foi desconto. No Pix, o servidor grava "settles" (o valor cheio) no metadata ao criar
// o pagamento; o navegador não consegue mudar isso.
export function settlement(p) {
  const paid = Number(p.transaction_amount) || 0;
  const settles = Number(p.metadata?.settles);
  const discount = Number.isFinite(settles) && settles > paid && settles - paid <= settles * 0.5 ? round2(settles - paid) : 0;
  return { paid, discount, value: round2(paid + discount) };
}

function entries(p, provider) {
  const { paid, discount } = settlement(p);
  const day = todayBR();
  const method = p.payment_method_id === 'pix' ? 'Pix' : `Cartão ${p.payment_method_id || ''}`.trim();
  const parc = p.installments > 1 ? ` em ${p.installments}x` : '';
  const fee = round2((p.fee_details || []).reduce((s, f) => s + (Number(f.amount) || 0), 0));
  const base = {
    type: 'credit', status: 'completed', expirationDate: day, paymentDate: day, competenceDate: day,
    _idpaymentProvider: provider,
    // sem "readonly": a limpeza de duplicados abaixo precisa poder apagar via API
  };
  const list = [{
    ...base,
    _f_val: paid,
    name: `Mercado Pago · ${tag(p.id)}`,
    desc: `${method}${parc} · ${tag(p.id)}${discount > 0 ? ` · pago ${brl(paid)} + desconto ${brl(discount)}` : ''}`,
    ...(fee > 0 ? { _f_fee: fee } : {}),
  }];
  // O desconto é uma linha própria: quem olha a reserva vê o que entrou e o que foi desconto, e o saldo zera.
  // A taxa igual ao valor faz essa linha valer zero no líquido (não é dinheiro que entrou).
  if (discount > 0) {
    list.push({ ...base, _f_val: discount, _f_fee: discount, name: `${DISCOUNT} · ${tag(p.id)}`, desc: `Desconto do pagamento no Pix · ${tag(p.id)}` });
  }
  return list;
}

// Lança e confere. A Stays exige a conta financeira (_idpaymentProvider), embora a documentação não a marque como
// obrigatória: sem ela responde 404, e foi isso que deixou a UW01J sem baixa. "ref" é o identificador longo.
async function record(code, ref, p) {
  const want = entries(p, await stays.paymentProviderId());
  const mine = async () => (await stays.listPayments(ref)).filter((x) => isOurs(x, p.id));
  const same = (w, x) => isDiscount(w) === isDiscount(x);
  let list = await mine();
  // Lançamentos da versão anterior do checkout trazem o valor cheio numa linha só: não somar o desconto de novo.
  const full = list.some((x) => !isDiscount(x) && Number(x._f_val) >= settlement(p).value);
  const needed = full ? want.slice(0, 1) : want;
  for (const w of needed) {
    if (!list.some((x) => same(w, x))) await stays.addPayment(ref, w);
  }
  list = await mine();
  for (const w of needed) {
    // Duas confirmações simultâneas podem lançar duas vezes: todas mantêm o de menor _id e apagam o resto.
    const dups = list.filter((x) => same(w, x)).sort((a, b) => String(a._id).localeCompare(String(b._id)));
    if (dups.length === 0) throw new Error(`lançamento não apareceu na Stays: ${code} ${tag(p.id)}`);
    for (const d of dups.slice(1)) {
      try { await stays.deletePayment(ref, d._id); } catch (e) { if (e.code !== 'stays_not_found') throw e; } // outra confirmação já apagou
    }
  }
}

export async function confirmPayment(paymentId, { payment } = {}) {
  const p = payment || (await mp.getPayment(paymentId));
  const code = String(p.external_reference || '').toUpperCase();
  const result = { paymentId: String(p.id), status: p.status, statusDetail: p.status_detail, reservation: code || null, recorded: false };
  if (p.status !== 'approved' || !code) return result;
  if (p.currency_id && p.currency_id !== 'BRL') {
    console.error('moeda inesperada', p.id, p.currency_id);
    return result;
  }

  // Pré-reserva cancelada pela Stays (prazo de 15 min vencido) antes de o pagamento chegar: as datas já foram
  // liberadas, então o pagamento é devolvido inteiro, como promete a Política de Cancelamento.
  const current = await stays.getReservation(code);
  const ref = current?._id || code;
  const already = (await stays.listPayments(ref)).some((x) => isOurs(x, p.id));
  const paidInStays = Number(current?.stats?._f_totalPaid) || 0;
  if ((!current || !OPEN.includes(current.type)) && !already) {
    // Baixa feita à mão e reserva cancelada depois: quem decide a devolução é a equipe, pela política.
    if (paidInStays > 0) {
      console.error('CONFERIR: reserva cancelada com baixa manual, sem devolução automática', p.id, code);
      return result;
    }
    await mp.refundPayment(p.id);
    console.log('devolvido', p.id, code, current ? current.type : 'reserva não encontrada');
    return { ...result, refunded: true };
  }

  // Baixa feita à mão no painel (saldo zero e nenhum lançamento nosso): não lançar de novo.
  const due = round2((Number(current?.price?._f_total) || 0) - paidInStays);
  if (!already && due <= 0) {
    console.error('CONFERIR: pagamento aprovado em reserva já quitada', p.id, code);
  } else {
    try {
      await record(code, ref, p);
    } catch (e) {
      // O dinheiro entrou: segura as datas mesmo sem a baixa e deixa o erro subir para tentar de novo.
      console.error('BAIXA FALHOU', p.id, code, e.message, e.details || '');
      if (current?.type === 'reserved') await stays.setType(ref, 'booked').catch((x) => console.error('segurar-datas', code, x.message));
      throw e;
    }
  }
  result.recorded = true;

  // Só depois da baixa: é esta mudança que dispara o e-mail de confirmação da Stays.
  if (current?.type === 'reserved') await stays.setType(ref, 'booked');
  return result;
}

// Confere no Mercado Pago o que existe para a reserva e lança na Stays o que faltar.
// É o que impede a página de dizer "expirou" ou pedir pagamento de uma reserva que já foi paga.
export async function reconcile(code) {
  const all = await mp.findByReservation(code);
  const approved = all.filter((p) => p.status === 'approved');
  const open = all.filter((p) => ['pending', 'in_process', 'authorized'].includes(p.status));
  let failed = 0; // valor aprovado que ainda não entrou na Stays
  let refunded = false;
  for (const p of approved) {
    try {
      if ((await confirmPayment(p.id, { payment: p })).refunded) refunded = true;
    } catch (e) {
      failed += settlement(p).value;
      console.error('reconcile', code, p.id, e.message);
    }
  }
  const settled = refunded ? 0 : round2(approved.reduce((s, p) => s + settlement(p).value, 0));
  const last = approved[0];
  return {
    settled, failed, refunded, open,
    payment: last && !refunded ? { id: String(last.id), method: last.payment_method_id === 'pix' ? 'pix' : 'card', amount: Number(last.transaction_amount), discount: settlement(last).discount } : null,
  };
}

// Reserva + Mercado Pago. Estados: payable | paid | confirming | unavailable | channel.
export async function checkoutState(code, payableReservation) {
  const before = await payableReservation(code);
  // Outro canal ou cancelada: abrir a página não mexe em dinheiro (a devolução fica com o webhook).
  if (['channel', 'unavailable'].includes(before.state)) return { ...before, payment: null, open: [] };
  let mpState;
  try {
    mpState = await reconcile(code);
  } catch (e) {
    // Sem resposta do Mercado Pago: reserva quitada aparece quitada; em aberto, melhor erro do que cobrar às cegas.
    if (before.state !== 'paid') throw e;
    return { ...before, payment: null, open: [] };
  }
  const now = mpState.payment || mpState.refunded ? await payableReservation(code) : before;
  let { state } = now;
  // Pagamento aprovado cobre o total: nunca pedir de novo, mesmo que a Stays ainda mostre saldo.
  if (state === 'payable' && mpState.failed > 0 && round2(now.paid + mpState.failed) >= now.total) state = 'confirming';
  else if (state === 'payable' && mpState.settled > 0 && mpState.settled >= now.total) state = 'paid';
  return { ...now, state, payment: mpState.payment, open: mpState.open };
}
