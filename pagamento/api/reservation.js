// Resumo da reserva para a página de pagamento. Não expõe dados pessoais do hóspede:
// só acomodação, datas, horários, número de hóspedes e o valor em aberto.
import { handler, send, reservationCode } from '../lib/http.js';
import { payableReservation, stays, listingTitle } from '../lib/stays.js';
import { checkoutState } from '../lib/confirm.js';
import { profileAsk } from '../lib/profile.js';

export default handler(['GET'], async (req, res) => {
  const code = reservationCode(req.query?.code);
  const lang = ['pt', 'en', 'es'].includes(req.query?.lang) ? req.query.lang : 'pt';
  const { reservation: r, total, paid, due, currency, state, payment } = await checkoutState(code, payableReservation);
  let listing = '';
  try {
    listing = r._idlisting ? listingTitle(await stays.getListing(r._idlisting), lang) : '';
  } catch (e) {
    console.error('listing', code, e.message);
  }
  const hold = r.type === 'reserved' && state === 'payable';
  send(res, 200, {
    code,
    state, // payable | paid | confirming | unavailable | channel
    // Só a pré-reserva tem prazo. Reserva confirmada nunca mostra contador nem aviso de expiração.
    hold,
    // Nomes dos campos do cadastro que faltam (nunca os valores).
    ask: hold ? await profileAsk(r) : [],
    payment: state === 'paid' || state === 'confirming' ? payment : null,
    listing,
    checkIn: r.checkInDate,
    checkInTime: r.checkInTime || null,
    checkOut: r.checkOutDate,
    checkOutTime: r.checkOutTime || null,
    guests: r.guests,
    currency,
    total,
    paid,
    due,
  });
});
