// Cancelamento pedido pelo hóspede no site (28/12/2026). Libera as datas na Stays; NÃO devolve dinheiro:
// o reembolso segue a Política de Cancelamento e é conferido pela equipe.
//
// Quem cancela prova que é o hóspede com o e-mail e o telefone da reserva (o código sozinho não basta).
// Desligado por padrão: só funciona com CANCEL_ENABLED=1.
import { handler, send, readJson, reservationCode, HttpError, todayBR } from '../lib/http.js';
import { env } from '../lib/env.js';
import { stays, otherChannel, payableReservation } from '../lib/stays.js';
import { checkoutState, OPEN } from '../lib/confirm.js';
import { mp } from '../lib/mp.js';

const mail = (v) => String(v || '').trim().toLowerCase();
const phone = (v) => String(v || '').replace(/\D/g, '');

export function isGuest(client, email, tel) {
  const mails = [client?.email, ...(client?.contactEmails || []).flatMap((e) => [e?.adr, e?.rawAdr])].map(mail).filter(Boolean);
  const tels = (client?.phones || []).flatMap((p) => [p?.iso, p?.rawNum]).map(phone).filter((n) => n.length >= 8);
  const t = phone(tel);
  // Os 8 últimos números: a pessoa pode digitar com ou sem +55, DDD ou zero.
  return mails.includes(mail(email)) && t.length >= 8 && tels.some((n) => n.slice(-8) === t.slice(-8));
}

export default handler(['POST'], async (req, res) => {
  if (!env().cancelEnabled) throw new HttpError(503, 'cancel_disabled');
  const input = readJson(req);
  const code = reservationCode(input.code);
  if (input.confirm !== true) throw new HttpError(400, 'not_confirmed');
  const r = await stays.getReservation(code);
  const client = r?._idclient ? await stays.getClient(r._idclient) : null;
  // A mesma resposta para código que não existe e dado que não confere: não revela qual foi o erro.
  if (!r || !isGuest(client, input.email, input.phone)) throw new HttpError(403, 'identity');
  if (otherChannel(r).blocked) throw new HttpError(409, 'channel');
  if (r.type === 'canceled') return send(res, 200, { canceled: true });
  if (!OPEN.includes(r.type) || !r.checkInDate || r.checkInDate <= todayBR()) throw new HttpError(409, 'needs_team');

  // Lança antes o que já foi pago, para a equipe ver o valor certo ao calcular o reembolso.
  const { state, open } = await checkoutState(code, payableReservation);
  if (state === 'confirming') throw new HttpError(409, 'needs_team');
  const ref = r._id || code;
  try {
    await stays.cancel(ref, 'Cancelado pelo hóspede no site. Reembolso conforme a Política de Cancelamento.');
  } catch (e) {
    // A resposta pode ter se perdido no caminho: quem decide é a leitura abaixo.
    console.error('cancelar', code, e.message, e.details || '');
  }
  if ((await stays.getReservation(code))?.type !== 'canceled') {
    console.error('CONFERIR: hóspede pediu cancelamento e a reserva não foi cancelada', code);
    throw new HttpError(502, 'not_canceled');
  }
  // Pix gerado e ainda não pago deixa de valer. Se for pago no meio do caminho, o webhook devolve inteiro.
  for (const p of open) await mp.cancelPayment(p.id).catch((e) => console.error('cancelar pix', code, p.id, e.message));
  console.log('cancelada pelo hóspede', code);
  send(res, 200, { canceled: true });
});
