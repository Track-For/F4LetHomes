// Consulta do navegador enquanto o Pix não é pago. Se o pagamento já foi aprovado, confirma a reserva
// (serve de reserva caso o webhook atrase). Só responde se o pagamento for mesmo daquela reserva.
import { handler, send, reservationCode, HttpError } from '../lib/http.js';
import { mp } from '../lib/mp.js';
import { confirmPayment } from '../lib/confirm.js';
import { stays } from '../lib/stays.js';

export default handler(['GET'], async (req, res) => {
  const code = reservationCode(req.query?.code);
  const id = String(req.query?.id || '');
  if (!/^\d{1,20}$/.test(id)) throw new HttpError(400, 'invalid_payment_id');
  const p = await mp.getPayment(id);
  if (String(p.external_reference || '').toUpperCase() !== code) throw new HttpError(404, 'payment_not_found');
  let confirmed = false;
  let refunded = false;
  let status = p.status;
  if (p.status === 'approved') {
    try {
      const out = await confirmPayment(id, { payment: p });
      confirmed = out.recorded;
      refunded = !!out.refunded;
    } catch (e) { console.error('confirm-poll', id, e.message); }
  } else if (p.status === 'pending') {
    // A Stays cancelou a pré-reserva: o Pix pendente deixa de valer, para ninguém pagar por datas liberadas.
    const r = await stays.getReservation(code);
    if (!r || !['reserved', 'booked', 'contract'].includes(r.type)) {
      try { await mp.cancelPayment(id); status = 'cancelled'; } catch (e) { console.error('cancel-pix', id, e.message); }
      send(res, 200, { id, status, statusDetail: 'reservation_expired', confirmed, expired: true });
      return;
    }
  }
  send(res, 200, { id, status, statusDetail: p.status_detail, confirmed, refunded });
});
