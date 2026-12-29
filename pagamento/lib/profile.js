// Cadastro do hóspede principal antes do pagamento (pedido do Lucio, 28/12/2026).
// A Stays só exige documento, endereço e nascimento de quem está se cadastrando; quem já tem conta passa sem eles.
// Profissão e horários não existem no formulário dela. Aqui se pergunta uma vez por reserva só o que falta.
//
// Privacidade: a página abre só com o código da reserva, então NADA do cadastro é devolvido ao navegador
// (só a lista do que falta) e só se preenche o que está vazio: ninguém troca dado de hóspede já cadastrado.
// Os valores nunca vão para o log.

import { stays } from './stays.js';

export const MARK = 'Dados do hóspede (site)';
const has = (v) => String(v ?? '').trim() !== '';
const done = (r) => String(r?.internalNote || '').includes(MARK);
export const editable = (r) => r?.type === 'reserved' && !done(r);

async function readClient(r) {
  if (!r?._idclient) return null;
  try { return await stays.getClient(r._idclient); } catch (e) { console.error('cadastro', r.id, e.message); return null; }
}

// Hóspede principal precisa ser adulto. Data ausente ou de menor de idade (ex.: a data de hoje, gravada por engano
// na TO02J em 28/12/2026) conta como não preenchida.
export function adultBirth(v, now = Date.now()) {
  const s = String(v || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T12:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s || d.getUTCFullYear() < 1900) return false;
  d.setUTCFullYear(d.getUTCFullYear() + 18);
  return d.getTime() <= now;
}

export function validCpf(v) {
  const n = String(v || '').replace(/\D/g, '');
  if (n.length !== 11 || /^(\d)\1+$/.test(n)) return false;
  const dig = (len) => { let s = 0; for (let i = 0; i < len; i++) s += Number(n[i]) * (len + 1 - i); return ((s * 10) % 11) % 10; };
  return dig(9) === Number(n[9]) && dig(10) === Number(n[10]);
}

// Campos a perguntar. Sem conseguir ler o cadastro, pergunta só o que a Stays não coleta.
export function missing(client) {
  const ask = ['profession', 'arrival', 'departure'];
  if (!client || !has(client.gender)) ask.push('gender');
  if (!client) return ask;
  const a = client.address || {};
  if (!has(a.street) || !has(a.city) || (!has(a.zip) && (a.countryCode || 'BR') === 'BR')) ask.push('address');
  if (client.kind !== 'company' && !adultBirth(client.birthDate)) ask.push('birthDate');
  // Quem já tem conta digita o documento no formulário da Stays, mas ela não guarda (visto na TO02J).
  if (!(client.documents || []).some((d) => has(d?.numb))) ask.push('document');
  return ask;
}

export async function profileAsk(r) {
  return editable(r) ? missing(await readClient(r)) : [];
}

const line = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

// Devolve { value, errors }: errors traz só os nomes dos campos.
export function validate(input, ask, now = Date.now()) {
  const errors = [];
  const value = {};
  const need = (k) => ask.includes(k);
  if (need('profession')) { value.profession = line(input.profession, 60); if (value.profession.length < 2) errors.push('profession'); }
  if (need('gender')) { value.gender = String(input.gender || ''); if (!['f', 'm', 'na'].includes(value.gender)) errors.push('gender'); }
  for (const k of ['arrival', 'departure']) {
    if (need(k)) { value[k] = String(input[k] || ''); if (!TIME.test(value[k])) errors.push(k); }
  }
  if (need('birthDate')) { value.birthDate = String(input.birthDate || ''); if (!adultBirth(value.birthDate, now)) errors.push('birthDate'); }
  if (need('document')) {
    const type = String(input.docType || '');
    let numb = line(input.docNumber, 30);
    if (!['cpf', 'id', 'passport'].includes(type)) errors.push('docType');
    if (type === 'cpf') numb = numb.replace(/\D/g, '');
    if (type === 'cpf' ? !validCpf(numb) : !/^[A-Za-z0-9][A-Za-z0-9 .\/-]{3,}$/.test(numb)) errors.push('docNumber');
    value.document = { type, numb };
  }
  if (need('address')) {
    const a = input.address || {};
    const country = String(a.country || '').toUpperCase();
    const br = country === 'BR';
    const out = {
      countryCode: country, zip: line(a.zip, 12), street: line(a.street, 120), streetNumber: line(a.number, 12),
      additional: line(a.additional, 60), region: line(a.region, 80), city: line(a.city, 80), state: line(a.state, 60),
    };
    if (!/^[A-Z]{2}$/.test(country)) errors.push('country');
    if (br) {
      const zip = out.zip.replace(/\D/g, '');
      if (zip.length === 8) out.zip = `${zip.slice(0, 5)}-${zip.slice(5)}`; else errors.push('zip');
      if (/^[A-Za-z]{2}$/.test(out.state)) { out.stateCode = out.state.toUpperCase(); out.state = out.stateCode; } else errors.push('state');
      if (!out.region) errors.push('region');
    }
    for (const [k, f] of [['street', 'street'], ['streetNumber', 'number'], ['city', 'city']]) if (!out[k]) errors.push(f);
    value.address = Object.fromEntries(Object.entries(out).filter(([, v]) => v !== ''));
  }
  return { value, errors };
}

const GENDER = { f: 'feminino', m: 'masculino', na: 'prefere não informar' };

function note(v, clientSaved) {
  const parts = [`Profissão: ${v.profession}`];
  if (v.gender) parts.push(`Sexo: ${GENDER[v.gender]}`);
  parts.push(`Chegada prevista: ${v.arrival}`, `Saída prevista: ${v.departure}`);
  // O cadastro não aceitou? O que seria perdido vai para a observação interna da reserva.
  if (!clientSaved) {
    if (v.birthDate) parts.push(`Nascimento: ${v.birthDate}`);
    if (v.document) parts.push(`Documento: ${v.document.type.toUpperCase()} ${v.document.numb}`);
    if (v.address) parts.push(`Endereço: ${Object.values(v.address).join(', ')}`);
  }
  return `${MARK}: ${parts.join(' · ')}`;
}

// Grava e confere. Devolve true só depois de ler a observação de volta.
export async function saveProfile(code, r, v) {
  const patch = {};
  if (v.gender === 'f' || v.gender === 'm') patch.gender = v.gender;
  if (v.birthDate) patch.birthDate = v.birthDate;
  if (v.address) patch.address = v.address;
  if (v.document) patch.documents = [v.document];
  let clientSaved = true;
  if (Object.keys(patch).length) {
    try {
      await stays.updateClient(r._idclient, patch);
      const left = missing(await stays.getClient(r._idclient)).filter((k) => ['birthDate', 'address', 'document'].includes(k) && v[k]);
      if (left.length) throw new Error(`não ficou gravado: ${left.join(',')}`);
    } catch (e) { clientSaved = false; console.error('cadastro: hóspede não atualizado', code, Object.keys(patch).join(','), e.message); }
  }
  // O PATCH da Stays exige "type". Relê agora: se a reserva acabou de ser paga ou caiu, não mexe nela.
  const now = await stays.getReservation(code);
  if (!editable(now)) return done(now);
  await stays.setNote(now._id || code, now.type, [now.internalNote, note(v, clientSaved)].filter(has).join('\n'));
  return done(await stays.getReservation(code));
}
