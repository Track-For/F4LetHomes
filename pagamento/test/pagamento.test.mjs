import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

process.env.MOCK_STAYS = '1';
process.env.MP_ACCESS_TOKEN = 'TEST-token-falso';
process.env.MP_PUBLIC_KEY = 'TEST-public-falsa';
process.env.PUBLIC_BASE_URL = 'https://pagamento.exemplo.com';

const { stays } = await import('../lib/stays.js');
const { confirmPayment } = await import('../lib/confirm.js');
const { validWebhookSignature } = await import('../lib/mp.js');
const { buildPayment, default: processPayment } = await import('../api/process-payment.js');
const reservationApi = (await import('../api/reservation.js')).default;
const webhook = (await import('../api/webhook-mp.js')).default;
const statusApi = (await import('../api/payment-status.js')).default;
const { env } = await import('../lib/env.js');
const configApi = (await import('../api/config.js')).default;

// ---------- dublês ----------
const db = stays._mockDb;
const fresh = structuredClone(db);
let mpPayments = {};
let mpCreated = [];
let mpRefunds = [];
let mpCancels = [];
let mpSearchDown = false;
let mpNext = 1000;

function mpPayment(over = {}) {
  const id = String(mpNext++);
  const p = { id: Number(id), status: 'approved', status_detail: 'accredited', currency_id: 'BRL', transaction_amount: 933, installments: 1, payment_method_id: 'visa', external_reference: 'TESTE1', fee_details: [{ amount: 46.46 }], ...over };
  mpPayments[id] = p;
  return p;
}

globalThis.fetch = async (url, opts = {}) => {
  const u = new URL(url);
  assert.equal(u.host, 'api.mercadopago.com', `fetch inesperado: ${url}`);
  if (opts.method === 'POST' && u.pathname === '/v1/payments') {
    const body = JSON.parse(opts.body);
    mpCreated.push({ body, headers: opts.headers });
    const p = mpPayment({ transaction_amount: body.transaction_amount, metadata: body.metadata, external_reference: body.external_reference, payment_method_id: body.payment_method_id, installments: body.installments || 1, status: body.payment_method_id === 'pix' ? 'pending' : 'approved' });
    if (body.payment_method_id === 'pix') {
      p.date_of_expiration = body.date_of_expiration;
      p.point_of_interaction = { transaction_data: { qr_code: 'pix-copy-code', qr_code_base64: 'cG5n' } };
    }
    return new Response(JSON.stringify(p), { status: 201 });
  }
  if (u.pathname === '/v1/payments/search') {
    if (mpSearchDown) return new Response('{}', { status: 500 });
    const code = u.searchParams.get('external_reference');
    const results = Object.values(mpPayments).filter((p) => p.external_reference === code).sort((a, b) => b.id - a.id);
    return new Response(JSON.stringify({ results }), { status: 200 });
  }
  const rf = u.pathname.match(/^\/v1\/payments\/(\d+)\/refunds$/);
  if (opts.method === 'POST' && rf && mpPayments[rf[1]]) {
    mpRefunds.push({ id: rf[1], headers: opts.headers });
    mpPayments[rf[1]].status = 'refunded';
    return new Response(JSON.stringify({ id: 1, payment_id: Number(rf[1]), status: 'approved' }), { status: 201 });
  }
  const m = u.pathname.match(/^\/v1\/payments\/(\d+)$/);
  if (opts.method === 'PUT' && m && mpPayments[m[1]]) {
    mpCancels.push(m[1]);
    Object.assign(mpPayments[m[1]], JSON.parse(opts.body));
    return new Response(JSON.stringify(mpPayments[m[1]]), { status: 200 });
  }
  if (m && mpPayments[m[1]]) return new Response(JSON.stringify(mpPayments[m[1]]), { status: 200 });
  return new Response('{"message":"not found"}', { status: 404 });
};

function call(fn, { method = 'GET', query = {}, body, headers = {} } = {}) {
  return new Promise((resolve) => {
    const res = {
      statusCode: 200, headers: {},
      setHeader(k, v) { this.headers[k.toLowerCase()] = v; },
      end(data) { resolve({ status: this.statusCode, body: data ? JSON.parse(data) : null }); },
    };
    fn({ method, query, body, headers }, res);
  });
}

beforeEach(() => {
  Object.assign(db, structuredClone(fresh));
  mpPayments = {};
  mpCreated = [];
  mpRefunds = [];
  mpCancels = [];
  mpSearchDown = false;
  stays._mockHook(null);
  delete process.env.MP_WEBHOOK_SECRET;
  delete process.env.PIX_EXPIRATION_MINUTES;
  delete process.env.PAYMENT_WINDOW_MINUTES;
});

// ---------- montagem do pagamento ----------
test('cartão: valor vem da Stays, não do navegador; parcelas limitadas', () => {
  const cfg = env();
  const body = buildPayment({ code: 'TESTE1', due: 933, method: 'credit_card', cfg, form: { transaction_amount: 1, token: 'tok', installments: 3, payment_method_id: 'visa', issuer_id: 25, payer: { email: 'a@b.com', identification: { type: 'CPF', number: '123.456.789-09' } } } });
  assert.equal(body.transaction_amount, 933);
  assert.equal(body.installments, 3);
  assert.equal(body.payer.identification.number, '12345678909');
  assert.equal(body.external_reference, 'TESTE1');
  assert.equal(body.notification_url, 'https://pagamento.exemplo.com/api/webhook-mp');
  assert.throws(() => buildPayment({ code: 'TESTE1', due: 933, method: 'credit_card', cfg, form: { token: 't', installments: 4, payment_method_id: 'visa', payer: { email: 'a@b.com' } } }), /too_many_installments/);
  assert.throws(() => buildPayment({ code: 'TESTE1', due: 933, method: 'credit_card', cfg, form: { token: 't', payment_method_id: 'visa', payer: { email: 'x' } } }), /invalid_email/);
});

test('Pix: expira em 30 min, no horário de Brasília', () => {
  const now = Date.UTC(2026, 10, 22, 23, 0, 0); // 20h00 em Brasília
  const body = buildPayment({ code: 'TESTE1', due: 933, method: 'bank_transfer', cfg: env(), now, form: { payment_method_id: 'pix', payer: { email: 'a@b.com' } } });
  assert.equal(body.payment_method_id, 'pix');
  assert.equal(body.date_of_expiration, '2026-11-22T20:30:00.000-03:00');
  assert.equal(body.token, undefined);
  // 5% de desconto: paga 886,35 e quita 933
  assert.equal(body.transaction_amount, 886.35);
  assert.equal(body.metadata.settles, 933);
  assert.equal(body.metadata.pix_discount, 46.65);
});

test('Pix com desconto: a Stays recebe o valor pago e o desconto em linhas separadas, e o saldo zera', async () => {
  const p = mpPayment({ payment_method_id: 'pix', transaction_amount: 886.35, metadata: { settles: 933 }, fee_details: [{ amount: 8.86 }] });
  await confirmPayment(String(p.id));
  const [pay, off] = db.payments.TESTE1;
  assert.equal(db.payments.TESTE1.length, 2);
  assert.equal(pay._f_val, 886.35);
  assert.equal(pay._f_fee, 8.86);
  assert.match(pay.desc, /desconto/);
  assert.equal(off._f_val, 46.65);
  assert.equal(off._f_fee, 46.65);
  assert.match(off.name, /Desconto Pix/);
  assert.equal(db.reservations.TESTE1.stats._f_totalPaid, 933);
  assert.equal(db.reservations.TESTE1.type, 'booked');
});

test('metadata "settles" absurdo não vira crédito', async () => {
  const p = mpPayment({ payment_method_id: 'pix', transaction_amount: 10, metadata: { settles: 933 } });
  await confirmPayment(String(p.id));
  assert.equal(db.payments.TESTE1[0]._f_val, 10);
});

// ---------- confirmação na Stays ----------
test('pagamento aprovado: lança um pagamento e confirma a reserva', async () => {
  const p = mpPayment();
  const r = await confirmPayment(String(p.id));
  assert.equal(r.recorded, true);
  const list = db.payments.TESTE1;
  assert.equal(list.length, 1);
  assert.equal(list[0].type, 'credit');
  assert.equal(list[0].status, 'completed');
  assert.equal(list[0]._f_val, 933);
  assert.equal(list[0]._f_fee, 46.46);
  assert.match(list[0].name, new RegExp(`MP ${p.id}`));
  assert.equal(db.reservations.TESTE1.type, 'booked');
  assert.equal(db.reservations.TESTE1.stats._f_totalPaid, 933);
});

test('confirmar duas vezes, ou ao mesmo tempo, não duplica', async () => {
  const p = mpPayment();
  await Promise.all([confirmPayment(String(p.id)), confirmPayment(String(p.id)), confirmPayment(String(p.id))]);
  await confirmPayment(String(p.id));
  assert.equal(db.payments.TESTE1.length, 1);
  assert.equal(db.reservations.TESTE1.stats._f_totalPaid, 933);
});

test('pagamento pendente ou recusado não mexe na reserva', async () => {
  for (const status of ['pending', 'rejected', 'in_process']) {
    const p = mpPayment({ status });
    const r = await confirmPayment(String(p.id));
    assert.equal(r.recorded, false);
  }
  assert.equal((db.payments.TESTE1 || []).length, 0);
  assert.equal(db.reservations.TESTE1.type, 'reserved');
});

// ---------- rotas ----------
test('GET /api/reservation: resumo sem dados pessoais e estados', async () => {
  const a = await call(reservationApi, { query: { code: 'teste1' } });
  assert.equal(a.status, 200);
  assert.deepEqual(Object.keys(a.body).sort(), ['ask', 'checkIn', 'checkInTime', 'checkOut', 'checkOutTime', 'code', 'currency', 'due', 'guests', 'hold', 'listing', 'paid', 'payment', 'state', 'total'].sort());
  assert.equal(a.body.checkInTime, '14:00');
  assert.equal(a.body.checkOutTime, '11:00');
  assert.equal(a.body.state, 'payable');
  assert.equal(a.body.due, 933);
  const paid = (await call(reservationApi, { query: { code: 'TESTE2' } })).body;
  assert.equal(paid.state, 'paid');
  assert.equal(paid.checkInTime, null);
  assert.equal(paid.checkOutTime, null);
  assert.equal((await call(reservationApi, { query: { code: 'NAOEXISTE' } })).status, 404);
});

test('reserva de outro canal (Airbnb, Booking, Expedia...) não aceita pagamento', async () => {
  assert.equal((await call(reservationApi, { query: { code: 'TESTE3' } })).body.state, 'channel');
  const r = await call(processPayment, { method: 'POST', body: { code: 'TESTE3', selectedPaymentMethod: 'credit_card', formData: { transaction_amount: 700, token: 'tok', installments: 1, payment_method_id: 'visa', payer: { email: 'h@exemplo.com' } } } });
  assert.equal(r.status, 409);
  assert.equal(mpCreated.length, 0);
  const { otherChannel } = await import('../lib/stays.js');
  assert.equal(otherChannel({ partner: { name: 'Airbnb' } }).blocked, true);
  assert.equal(otherChannel({ partner: { name: 'API booking.com' } }).blocked, true);
  assert.equal(otherChannel({ partnerCode: 'HM2QNZPDN1' }).blocked, true);
  assert.equal(otherChannel({}).blocked, false);
  assert.equal(otherChannel({ partner: { name: 'Site' } }).blocked, false);
  assert.equal((await call(reservationApi, { query: { code: '../x' } })).status, 400);
});

test('POST /api/process-payment: cartão aprovado já confirma a reserva', async () => {
  const r = await call(processPayment, { method: 'POST', body: { code: 'TESTE1', selectedPaymentMethod: 'credit_card', formData: { transaction_amount: 10, token: 'tok', installments: 2, payment_method_id: 'master', payer: { email: 'h@exemplo.com' } } } });
  assert.equal(r.status, 200);
  assert.equal(r.body.status, 'approved');
  assert.equal(mpCreated[0].body.transaction_amount, 933);
  assert.ok(mpCreated[0].headers['X-Idempotency-Key']);
  assert.equal(db.reservations.TESTE1.type, 'booked');
  assert.equal(db.payments.TESTE1.length, 1);
});

test('POST /api/process-payment: reserva já paga é recusada', async () => {
  const r = await call(processPayment, { method: 'POST', body: { code: 'TESTE2', formData: { payment_method_id: 'pix', payer: { email: 'h@exemplo.com' } } } });
  assert.equal(r.status, 409);
  assert.equal(r.body.error, 'already_paid');
  assert.equal(mpCreated.length, 0);
});

test('Pix: fica pendente; a consulta e o webhook confirmam quando aprovar', async () => {
  const r = await call(processPayment, { method: 'POST', body: { code: 'TESTE1', selectedPaymentMethod: 'bank_transfer', formData: { payment_method_id: 'pix', payer: { email: 'h@exemplo.com' } } } });
  assert.equal(r.body.status, 'pending');
  assert.equal(r.body.confirmed, false);
  assert.deepEqual(r.body.pix, { code: 'pix-copy-code', qrImage: 'cG5n' });
  assert.equal(db.reservations.TESTE1.type, 'reserved');

  // consulta de outra reserva não vaza o status
  assert.equal((await call(statusApi, { query: { code: 'TESTE2', id: r.body.id } })).status, 404);

  mpPayments[r.body.id].status = 'approved';
  const w = await call(webhook, { method: 'POST', query: { 'data.id': r.body.id, type: 'payment' }, body: { type: 'payment', data: { id: r.body.id } } });
  assert.equal(w.status, 200);
  assert.equal(w.body.recorded, true);
  const s = await call(statusApi, { query: { code: 'TESTE1', id: r.body.id } });
  assert.equal(s.body.status, 'approved');
  assert.equal(db.payments.TESTE1.length, 2);
  assert.equal(db.reservations.TESTE1.type, 'booked');
});

test('webhook: assinatura obrigatória quando MP_WEBHOOK_SECRET existe', async () => {
  process.env.MP_WEBHOOK_SECRET = 'segredo';
  const p = mpPayment();
  const id = String(p.id);
  const bad = await call(webhook, { method: 'POST', query: { 'data.id': id, type: 'payment' }, body: { type: 'payment' }, headers: { 'x-signature': 'ts=1,v1=abc', 'x-request-id': 'r1' } });
  assert.equal(bad.status, 401);
  assert.equal((db.payments.TESTE1 || []).length, 0);

  const ts = String(Math.floor(Date.now() / 1000));
  const v1 = crypto.createHmac('sha256', 'segredo').update(`id:${id};request-id:r1;ts:${ts};`).digest('hex');
  const ok = await call(webhook, { method: 'POST', query: { 'data.id': id, type: 'payment' }, body: { type: 'payment' }, headers: { 'x-signature': `ts=${ts},v1=${v1}`, 'x-request-id': 'r1' } });
  assert.equal(ok.status, 200);
  assert.equal(db.payments.TESTE1.length, 1);
});

test('webhook: ignora eventos que não são de pagamento', async () => {
  const r = await call(webhook, { method: 'POST', query: { type: 'merchant_order', id: '1' }, body: {} });
  assert.equal(r.status, 200);
  assert.equal(r.body.ignored, true);
});

test('assinatura: rejeita v1 de outro segredo', () => {
  const ts = '1704908010';
  const v1 = crypto.createHmac('sha256', 'outro').update(`id:123;request-id:r;ts:${ts};`).digest('hex');
  assert.equal(validWebhookSignature({ signature: `ts=${ts},v1=${v1}`, requestId: 'r', dataId: '123', secret: 'segredo' }), false);
});

// ---------- prazo de 15 minutos da pré-reserva (14/12/2026) ----------
test('Pix: vencimento nunca abaixo de 30 min (mínimo do Mercado Pago), mesmo se configurado para 15', () => {
  process.env.PIX_EXPIRATION_MINUTES = '15';
  const now = Date.UTC(2026, 10, 22, 23, 0, 0);
  const body = buildPayment({ code: 'TESTE1', due: 933, method: 'bank_transfer', cfg: env(), now, form: { payment_method_id: 'pix', payer: { email: 'a@b.com' } } });
  assert.equal(body.date_of_expiration, '2026-11-22T20:30:00.000-03:00');
});

test('GET /api/config: prazo para pagar de 15 min, configurável', async () => {
  assert.equal((await call(configApi)).body.paymentWindowMinutes, 15);
  process.env.PAYMENT_WINDOW_MINUTES = '20';
  assert.equal((await call(configApi)).body.paymentWindowMinutes, 20);
});

test('pagamento aprovado depois que a Stays cancelou a pré-reserva: devolve inteiro e não lança na reserva', async () => {
  db.reservations.TESTE1.type = 'canceled';
  const p = mpPayment();
  const r = await confirmPayment(String(p.id));
  assert.equal(r.recorded, false);
  assert.equal(r.refunded, true);
  assert.equal(mpRefunds.length, 1);
  assert.equal(mpRefunds[0].headers['X-Idempotency-Key'], `refund-${p.id}`);
  assert.equal((db.payments.TESTE1 || []).length, 0);
  assert.equal(db.reservations.TESTE1.type, 'canceled');
  // o webhook repetido não devolve de novo (o pagamento já está "refunded")
  const w = await call(webhook, { method: 'POST', query: { 'data.id': String(p.id), type: 'payment' }, body: { type: 'payment' } });
  assert.equal(w.status, 200);
  assert.equal(mpRefunds.length, 1);
});

test('Pix pago depois dos 15 min, mas antes de a Stays cancelar: a reserva é confirmada', async () => {
  const r = await call(processPayment, { method: 'POST', body: { code: 'TESTE1', selectedPaymentMethod: 'bank_transfer', formData: { payment_method_id: 'pix', payer: { email: 'h@exemplo.com' } } } });
  mpPayments[r.body.id].status = 'approved';
  const s = await call(statusApi, { query: { code: 'TESTE1', id: r.body.id } });
  assert.equal(s.body.confirmed, true);
  assert.equal(mpRefunds.length, 0);
  assert.equal(db.reservations.TESTE1.type, 'booked');
});

test('Pix pendente e pré-reserva cancelada: a consulta cancela o Pix no Mercado Pago', async () => {
  const r = await call(processPayment, { method: 'POST', body: { code: 'TESTE1', selectedPaymentMethod: 'bank_transfer', formData: { payment_method_id: 'pix', payer: { email: 'h@exemplo.com' } } } });
  db.reservations.TESTE1.type = 'canceled';
  const s = await call(statusApi, { query: { code: 'TESTE1', id: r.body.id } });
  assert.equal(s.status, 200);
  assert.equal(s.body.expired, true);
  assert.equal(s.body.status, 'cancelled');
  assert.deepEqual(mpCancels, [r.body.id]);
  assert.equal(mpPayments[r.body.id].status, 'cancelled');
  // e não dá para gerar outro pagamento para a reserva cancelada
  const again = await call(processPayment, { method: 'POST', body: { code: 'TESTE1', selectedPaymentMethod: 'bank_transfer', formData: { payment_method_id: 'pix', payer: { email: 'h@exemplo.com' } } } });
  assert.equal(again.status, 409);
  assert.equal(again.body.error, 'reservation_unavailable');
});

test('Pix pendente com a pré-reserva ainda aberta: nada é cancelado', async () => {
  const r = await call(processPayment, { method: 'POST', body: { code: 'TESTE1', selectedPaymentMethod: 'bank_transfer', formData: { payment_method_id: 'pix', payer: { email: 'h@exemplo.com' } } } });
  const s = await call(statusApi, { query: { code: 'TESTE1', id: r.body.id } });
  assert.equal(s.body.status, 'pending');
  assert.equal(mpCancels.length, 0);
});

// ---------- relatório do Lucio, 25/12/2026 (reserva UW01J) ----------
const newPix = (extra = {}) => call(processPayment, { method: 'POST', body: { code: 'TESTE1', selectedPaymentMethod: 'bank_transfer', formData: { payment_method_id: 'pix', payer: { email: 'h@exemplo.com' } }, ...extra } });
const newCard = () => call(processPayment, { method: 'POST', body: { code: 'TESTE1', selectedPaymentMethod: 'credit_card', formData: { token: 'tok', installments: 1, payment_method_id: 'visa', payer: { email: 'h@exemplo.com' } } } });
const view = () => call(reservationApi, { query: { code: 'TESTE1' } });
const hook = (id) => call(webhook, { method: 'POST', query: { 'data.id': String(id), type: 'payment' }, body: { type: 'payment' } });
// A Stays recusando o lançamento
const recusaLancamento = () => stays._mockHook((method, path) => {
  if (method === 'POST' && path.endsWith('/payments')) throw Object.assign(new Error('Stays 404'), { code: 'stays_not_found' });
});

test('escrita na Stays usa o identificador longo, nunca o código curto', async () => {
  const seen = [];
  stays._mockHook((method, path) => { if (method !== 'GET') seen.push(path); });
  const p = mpPayment();
  await confirmPayment(String(p.id));
  assert.ok(seen.length >= 2);
  assert.ok(seen.every((x) => x.startsWith('/booking/reservations/m1')), seen.join());
});

test('404 da Stays ao gravar é erro, não sucesso em silêncio; ao ler, é "não existe"', async () => {
  const saved = { mock: process.env.MOCK_STAYS, fetch: globalThis.fetch };
  Object.assign(process.env, { MOCK_STAYS: '0', STAYS_CLIENT_ID: 'x', STAYS_CLIENT_SECRET: 'y' });
  globalThis.fetch = async () => new Response('{}', { status: 404 });
  try {
    assert.equal(await stays.getReservation('UW01J'), null);
    await assert.rejects(stays.addPayment('UW01J', {}), /404/);
    await assert.rejects(stays.setType('UW01J', 'booked'), /404/);
  } finally {
    process.env.MOCK_STAYS = saved.mock; globalThis.fetch = saved.fetch;
    delete process.env.STAYS_CLIENT_ID; delete process.env.STAYS_CLIENT_SECRET;
  }
});

test('baixa recusada: não diz que confirmou, segura as datas, avisa o MP para tentar de novo e se resolve sozinha', async () => {
  recusaLancamento();
  const { body: { id } } = await newPix();
  mpPayments[id].status = 'approved';
  assert.equal((await hook(id)).status, 500);
  assert.equal((await call(statusApi, { query: { code: 'TESTE1', id } })).body.confirmed, false);
  assert.equal(db.reservations.TESTE1.type, 'booked'); // datas guardadas
  const v = await view();
  assert.equal(v.body.state, 'confirming');
  assert.equal(v.body.hold, false);
  assert.equal((await newPix()).body.error, 'already_paid'); // não cobra de novo
  assert.equal(mpRefunds.length, 0);
  // a Stays volta: a próxima tentativa lança
  stays._mockHook(null);
  assert.equal((await hook(id)).body.recorded, true);
  assert.equal(db.reservations.TESTE1.stats._f_totalPaid, 933);
  assert.equal((await view()).body.state, 'paid');
});

test('a reserva só vira "confirmada" (e dispara o e-mail) depois da baixa', async () => {
  const order = [];
  stays._mockHook((method, path) => { if (method === 'POST' || method === 'PATCH') order.push(method); });
  const { body: { id } } = await newPix();
  mpPayments[id].status = 'approved';
  await hook(id);
  assert.deepEqual(order, ['POST', 'POST', 'PATCH']);
});

test('página reaberta depois de pagar: mostra paga, com valor e desconto, sem contador', async () => {
  const { body: { id } } = await newPix();
  assert.equal((await view()).body.hold, true);
  mpPayments[id].status = 'approved'; // pago com a página fechada e o webhook perdido
  const v = (await view()).body;
  assert.equal(v.state, 'paid');
  assert.equal(v.due, 0);
  assert.equal(v.hold, false);
  assert.deepEqual(v.payment, { id, method: 'pix', amount: 886.35, discount: 46.65 });
  assert.equal(db.payments.TESTE1.length, 2);
  await view();
  assert.equal(db.payments.TESTE1.length, 2); // reabrir não lança de novo
});

test('caso UW01J: reserva confirmada com saldo pendente e Pix aprovado: "Pagar agora" dá baixa em vez de cobrar', async () => {
  db.reservations.TESTE1.type = 'booked';
  mpPayment({ payment_method_id: 'pix', transaction_amount: 886.35, metadata: { settles: 933 } });
  const r = await newPix();
  assert.equal(r.status, 409);
  assert.equal(r.body.error, 'already_paid');
  assert.equal(mpCreated.length, 0);
  assert.equal(db.reservations.TESTE1.stats._f_totalPaid, 933);
});

test('baixa feita à mão no painel: não lança de novo; cancelada depois: não devolve sozinho', async () => {
  const p = mpPayment();
  db.reservations.TESTE1.type = 'booked';
  db.reservations.TESTE1.stats._f_totalPaid = 933;
  assert.equal((await confirmPayment(String(p.id))).recorded, true);
  assert.equal((db.payments.TESTE1 || []).length, 0);
  db.reservations.TESTE1.type = 'canceled';
  assert.equal((await confirmPayment(String(p.id))).refunded, undefined);
  assert.equal(mpRefunds.length, 0);
});

test('abrir a página de uma reserva cancelada não devolve dinheiro', async () => {
  mpPayment();
  db.reservations.TESTE1.type = 'canceled';
  assert.equal((await view()).body.state, 'unavailable');
  assert.equal(mpRefunds.length, 0);
});

test('lançamento da versão anterior (valor cheio numa linha) não ganha desconto em dobro', async () => {
  const p = mpPayment({ payment_method_id: 'pix', transaction_amount: 886.35, metadata: { settles: 933 } });
  await stays.addPayment('m1', { type: 'credit', _idpaymentProvider: 'b1', _f_val: 933, name: `Mercado Pago · MP ${p.id}` });
  await confirmPayment(String(p.id));
  assert.equal(db.payments.TESTE1.length, 1);
  assert.equal(db.reservations.TESTE1.type, 'booked');
});

test('uma cobrança por vez: repete o mesmo Pix; ao trocar para cartão, cancela o Pix antigo', async () => {
  const a = await newPix();
  const b = await newPix();
  assert.equal(b.body.id, a.body.id);
  assert.equal(b.body.pix.code, 'pix-copy-code');
  assert.equal(mpCreated.length, 1);
  const c = await newCard();
  assert.equal(c.body.status, 'approved');
  assert.deepEqual(mpCancels, [a.body.id]);
});

test('Mercado Pago fora do ar: não oferece pagamento às cegas, e reserva quitada continua quitada', async () => {
  mpSearchDown = true;
  assert.equal((await view()).status, 502);
  assert.equal((await newPix()).status, 502);
  assert.equal(mpCreated.length, 0);
  assert.equal((await call(reservationApi, { query: { code: 'TESTE2' } })).body.state, 'paid');
});

test('lança na conta financeira do checkout; sem achar exatamente uma, falha em vez de lançar na errada', async () => {
  const p = mpPayment();
  await confirmPayment(String(p.id));
  assert.equal(db.payments.TESTE1[0]._idpaymentProvider, 'b1');
  db.payments = {}; db.reservations.TESTE1.stats._f_totalPaid = 0;
  db.providers = [{ _id: 'b0', internalName: 'Virtual bank' }];
  await assert.rejects(confirmPayment(String(p.id)), /0 encontradas/);
  assert.equal((db.payments.TESTE1 || []).length, 0);
});

// ---------- cadastro do hóspede principal (28/12/2026) ----------
const profileApi = (await import('../api/guest-profile.js')).default;
const FULL = { code: 'TESTE1', profession: 'Professora', gender: 'f', arrival: '15:30', departure: '10:00', birthDate: '1990-02-28', docType: 'cpf', docNumber: '529.982.247-25', address: { country: 'BR', zip: '74150030', street: 'Av. Portugal', number: '1148', additional: '', region: 'Setor Marista', city: 'Goiânia', state: 'go' } };
const post = (body) => call(profileApi, { method: 'POST', body });

test('cadastro: a reserva diz só o nome do que falta, sem expor dados', async () => {
  db.clients.C1.gender = 'm';
  const r = await call(reservationApi, { query: { code: 'TESTE1' } });
  assert.deepEqual([...r.body.ask].sort(), ['address', 'arrival', 'birthDate', 'departure', 'document', 'profession']);
  assert.doesNotMatch(JSON.stringify(r.body), /hospede@exemplo|Hóspede Teste/);
});

test('cadastro: grava, preserva a observação que existia e não pergunta de novo', async () => {
  db.reservations.TESTE1.internalNote = 'Cliente antigo';
  assert.deepEqual((await post(FULL)).body, { saved: true });
  assert.equal(db.clients.C1.gender, 'f');
  assert.equal(db.clients.C1.address.zip, '74150-030');
  assert.equal(db.clients.C1.address.stateCode, 'GO');
  assert.match(db.reservations.TESTE1.internalNote, /^Cliente antigo\nDados do hóspede \(site\): Profissão: Professora · Sexo: feminino · Chegada prevista: 15:30 · Saída prevista: 10:00$/);
  assert.equal(db.reservations.TESTE1.type, 'reserved');
  assert.deepEqual((await call(reservationApi, { query: { code: 'TESTE1' } })).body.ask, []);
  assert.equal((await post({ ...FULL, profession: 'Outra' })).status, 409);
});

test('cadastro: não troca dado que o hóspede já tem', async () => {
  Object.assign(db.clients.C1, { gender: 'm', birthDate: '1980-01-01', documents: [{ type: 'passport', numb: 'AB1' }], address: { street: 'Rua A', city: 'Natal', zip: '59000-000', countryCode: 'BR' } });
  assert.equal((await post(FULL)).body.saved, true);
  assert.equal(db.clients.C1.gender, 'm');
  assert.equal(db.clients.C1.birthDate, '1980-01-01');
  assert.equal(db.clients.C1.address.street, 'Rua A');
  assert.equal(db.clients.C1.documents[0].numb, 'AB1');
});

test('cadastro: recusa campo vazio ou inválido e aceita estrangeiro sem CEP', async () => {
  const bad = await post({ ...FULL, profession: ' ', gender: 'x', arrival: '25:00', birthDate: '2027-02-30', docNumber: '111.111.111-11', address: { country: 'BR', zip: '123' } });
  assert.equal(bad.status, 400);
  assert.deepEqual([...bad.body.fields].sort(), ['arrival', 'birthDate', 'city', 'docNumber', 'gender', 'number', 'profession', 'region', 'state', 'street', 'zip']);
  assert.equal(db.reservations.TESTE1.internalNote, undefined);
  assert.equal((await post({ ...FULL, gender: 'na', address: { country: 'IE', street: 'Main St', number: '5', city: 'Cork' } })).body.saved, true);
  assert.equal(db.clients.C1.gender, undefined);
});

test('cadastro: Stays falhando não impede o pagamento, e o que o cadastro recusou vai para a observação', async () => {
  stays._mockHook((method, path) => { if (method === 'PATCH' && path.includes('/clients/')) throw new Error('fora do ar'); });
  assert.equal((await post(FULL)).body.saved, true);
  assert.match(db.reservations.TESTE1.internalNote, /Nascimento: 1990-02-28 · Documento: CPF 52998224725 · Endereço: BR, 74150-030, Av\. Portugal/);
  delete db.reservations.TESTE1.internalNote;
  stays._mockHook((method) => { if (method === 'PATCH') throw new Error('fora do ar'); });
  const r = await post(FULL);
  assert.equal(r.status, 200);
  assert.equal(r.body.saved, false);
  stays._mockHook((method, path) => { if (path.includes('/clients/')) throw new Error('fora do ar'); });
  assert.deepEqual((await call(reservationApi, { query: { code: 'TESTE1' } })).body.ask.sort(), ['arrival', 'departure', 'gender', 'profession']);
});

test('cadastro: reserva paga, cancelada, de outro canal ou confirmada no meio do caminho não é alterada', async () => {
  for (const code of ['TESTE2', 'TESTE3']) assert.equal((await post({ ...FULL, code })).status, 409);
  let reads = 0;
  stays._mockHook((method, path) => { if (method === 'GET' && path === '/booking/reservations/TESTE1' && ++reads === 2) db.reservations.TESTE1.type = 'booked'; });
  assert.equal((await post(FULL)).body.saved, false);
  assert.equal(db.reservations.TESTE1.type, 'booked');
  assert.equal(db.reservations.TESTE1.internalNote, undefined);
});

test('cadastro: data de hoje ou de menor de idade não vale, nem já gravada na Stays (TO02J)', async () => {
  const iso = (y) => { const d = new Date(); d.setUTCFullYear(d.getUTCFullYear() - y); return d.toISOString().slice(0, 10); };
  for (const birthDate of [iso(0), iso(17)]) assert.deepEqual((await post({ ...FULL, birthDate })).body.fields, ['birthDate']);
  db.clients.C1.birthDate = iso(0);
  assert.ok((await call(reservationApi, { query: { code: 'TESTE1' } })).body.ask.includes('birthDate'));
  assert.equal((await post(FULL)).body.saved, true);
  assert.equal(db.clients.C1.birthDate, '1990-02-28');
});

test('cadastro: documento aceita CPF válido, RG e passaporte', async () => {
  assert.deepEqual((await post({ ...FULL, docNumber: '529.982.247-24' })).body.fields, ['docNumber']);
  assert.deepEqual((await post({ ...FULL, docType: 'cnh' })).body.fields, ['docType']);
  assert.equal((await post({ ...FULL, docType: 'id', docNumber: 'MG-12.345.678' })).body.saved, true);
  assert.deepEqual(db.clients.C1.documents, [{ type: 'id', numb: 'MG-12.345.678' }]);
});

// ---------- cancelamento pelo hóspede (28/12/2026) ----------
const cancelApi = (await import('../api/cancel.js')).default;
const ID = { email: ' Hospede@Exemplo.com ', phone: '(62) 99999-0000', confirm: true };
const cancel = (body) => call(cancelApi, { method: 'POST', body: { code: 'TESTE1', ...ID, ...body } });
const future = () => { for (const r of Object.values(db.reservations)) { r.checkInDate = '2099-01-10'; r.checkOutDate = '2099-01-12'; } };

test('cancelar: desligado por padrão', async () => {
  delete process.env.CANCEL_ENABLED; future();
  assert.equal((await cancel()).status, 503);
  assert.equal(db.reservations.TESTE1.type, 'reserved');
});

test('cancelar: exige confirmação, e-mail e telefone certos, sem dizer qual errou', async () => {
  process.env.CANCEL_ENABLED = '1'; future();
  assert.equal((await cancel({ confirm: false })).status, 400);
  const wrong = [await cancel({ email: 'outra@exemplo.com' }), await cancel({ phone: '62988887777' }), await cancel({ phone: '0000' }), await cancel({ email: '' }), await cancel({ code: 'NAOEXISTE' })];
  for (const r of wrong) { assert.equal(r.status, 403); assert.deepEqual(r.body, { error: 'identity' }); }
  assert.equal(db.reservations.TESTE1.type, 'reserved');
  db.clients.C1.phones = [];
  assert.equal((await cancel()).status, 403);
});

test('cancelar: reserva paga é cancelada, sem devolver dinheiro sozinho; repetir não dá erro', async () => {
  process.env.CANCEL_ENABLED = '1'; future();
  assert.deepEqual((await cancel({ code: 'TESTE2' })).body, { canceled: true });
  assert.equal(db.reservations.TESTE2.type, 'canceled');
  assert.equal(db.reservations.TESTE2.isGuestCancellationRequested, true);
  assert.equal(mpRefunds.length, 0);
  assert.deepEqual((await cancel({ code: 'TESTE2' })).body, { canceled: true });
});

test('cancelar: Pix em aberto deixa de valer', async () => {
  process.env.CANCEL_ENABLED = '1'; future();
  const p = mpPayment({ status: 'pending', payment_method_id: 'pix' });
  assert.equal((await cancel()).body.canceled, true);
  assert.deepEqual(mpCancels, [String(p.id)]);
});

test('cancelar: outro canal, no dia do check-in e reserva bloqueada ficam com a equipe', async () => {
  process.env.CANCEL_ENABLED = '1'; future();
  assert.deepEqual((await cancel({ code: 'TESTE3' })).body, { error: 'channel' });
  db.reservations.TESTE1.checkInDate = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
  assert.deepEqual((await cancel()).body, { error: 'needs_team' });
  future(); db.reservations.TESTE1.type = 'blocked';
  assert.deepEqual((await cancel()).body, { error: 'needs_team' });
});

test('cancelar: só diz que cancelou depois de ler de volta', async () => {
  process.env.CANCEL_ENABLED = '1'; future();
  stays._mockHook((method) => { if (method === 'PATCH') throw new Error('fora do ar'); });
  assert.deepEqual((await cancel()).body, { error: 'not_canceled' });
  // A Stays cancelou, mas a resposta se perdeu.
  stays._mockHook((method, path, body) => { if (method === 'PATCH' && body.type === 'canceled') { db.reservations.TESTE1.type = 'canceled'; throw new Error('resposta perdida'); } });
  assert.deepEqual((await cancel()).body, { canceled: true });
});
