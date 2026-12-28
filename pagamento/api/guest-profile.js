// Recebe o cadastro que falta do hóspede principal, antes do pagamento. Nunca devolve dados do hóspede.
// Falha na Stays não impede o pagamento: responde saved: false e a página segue.
import { handler, send, readJson, reservationCode, HttpError } from '../lib/http.js';
import { payableReservation } from '../lib/stays.js';
import { editable, profileAsk, validate, saveProfile } from '../lib/profile.js';

export default handler(['POST'], async (req, res) => {
  const input = readJson(req);
  const code = reservationCode(input.code);
  const { reservation: r, state } = await payableReservation(code);
  if (state !== 'payable' || !editable(r)) throw new HttpError(409, 'profile_closed');
  const { value, errors } = validate(input, await profileAsk(r));
  if (errors.length) return send(res, 400, { error: 'invalid_profile', fields: errors });
  let saved = false;
  try { saved = await saveProfile(code, r, value); } catch (e) { console.error('cadastro: reserva não atualizada', code, e.message); }
  if (!saved) console.error('CONFERIR: cadastro do hóspede não gravado', code);
  send(res, 200, { saved });
});
