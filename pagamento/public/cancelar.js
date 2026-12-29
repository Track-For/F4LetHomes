/* Página de cancelamento pelo hóspede: /cancelar/CODIGO?lang=pt|en|es (28/12/2026) */
(function () {
  var TX = {
    pt: { title: 'Cancelar reserva', lead: 'Confira a reserva e confirme com os dados do hóspede principal. As datas são liberadas na hora.',
      booking: 'Reserva', checkIn: 'Check-in', checkOut: 'Checkout', guests: 'Hóspedes', refundTitle: 'Sobre o reembolso', refund: 'O cancelamento não devolve o valor automaticamente. O reembolso segue a Política de Cancelamento, e a nossa equipe confirma o valor com você. Prazos: Pix em até 24 horas; no cartão, o crédito aparece na fatura conforme o prazo da operadora.', policy: 'Ver a Política de Cancelamento',
      email: 'E-mail usado na reserva', phone: 'Telefone usado na reserva', ok: 'Quero cancelar esta reserva e sei que isso não pode ser desfeito.', send: 'Cancelar a reserva', sending: 'Cancelando...', wa: 'Prefiro falar com a equipe no WhatsApp', waText: 'Olá! Quero falar sobre o cancelamento da reserva ',
      done: 'Reserva cancelada. As datas já foram liberadas. Se houve pagamento, a nossa equipe entra em contato sobre o reembolso, conforme a Política de Cancelamento.',
      fill: 'Preencha o e-mail, o telefone e marque a confirmação.', identity: 'Os dados não conferem com a reserva. Use o e-mail e o telefone informados na hora de reservar.', channel: 'Esta reserva foi feita em outro site (Booking, Airbnb, Decolar ou Expedia). O cancelamento é feito por lá.', gone: 'Esta reserva já foi cancelada ou não está mais ativa.', notFound: 'Não encontramos esta reserva. Confira o código no seu e-mail.', team: 'Esta reserva precisa ser cancelada pela nossa equipe. Fale com a gente no WhatsApp.', fail: 'Não conseguimos concluir agora, e a sua reserva pode continuar valendo. Tente de novo ou fale com a gente no WhatsApp.' },
    en: { title: 'Cancel booking', lead: 'Check the booking and confirm with the main guest details. The dates are released immediately.',
      booking: 'Booking', checkIn: 'Check-in', checkOut: 'Check-out', guests: 'Guests', refundTitle: 'About your refund', refund: 'Cancelling does not refund the amount automatically. The refund follows the Cancellation Policy, and our team will confirm the amount with you. Timing: Pix within 24 hours; card refunds appear on your statement according to your card issuer.', policy: 'See the Cancellation Policy',
      email: 'Email used for the booking', phone: 'Phone used for the booking', ok: 'I want to cancel this booking and I know this cannot be undone.', send: 'Cancel booking', sending: 'Cancelling...', wa: 'I would rather talk to the team on WhatsApp', waText: 'Hello! I would like to talk about cancelling booking ',
      done: 'Booking cancelled. The dates have been released. If you made a payment, our team will contact you about the refund, according to the Cancellation Policy.',
      fill: 'Fill in the email and phone and tick the confirmation.', identity: 'The details do not match the booking. Use the email and phone you gave when booking.', channel: 'This booking was made on another site (Booking, Airbnb, Decolar or Expedia). Please cancel it there.', gone: 'This booking has already been cancelled or is no longer active.', notFound: 'We could not find this booking. Check the code in your email.', team: 'This booking has to be cancelled by our team. Please message us on WhatsApp.', fail: 'We could not complete this now, and your booking may still be valid. Try again or message us on WhatsApp.' },
    es: { title: 'Cancelar reserva', lead: 'Revisa la reserva y confirma con los datos del huésped principal. Las fechas se liberan al instante.',
      booking: 'Reserva', checkIn: 'Check-in', checkOut: 'Check-out', guests: 'Huéspedes', refundTitle: 'Sobre el reembolso', refund: 'La cancelación no devuelve el importe automáticamente. El reembolso sigue la Política de Cancelación y nuestro equipo confirma el importe contigo. Plazos: Pix en hasta 24 horas; con tarjeta, el crédito aparece en el extracto según el plazo de la operadora.', policy: 'Ver la Política de Cancelación',
      email: 'Correo usado en la reserva', phone: 'Teléfono usado en la reserva', ok: 'Quiero cancelar esta reserva y sé que no se puede deshacer.', send: 'Cancelar la reserva', sending: 'Cancelando...', wa: 'Prefiero hablar con el equipo por WhatsApp', waText: '¡Hola! Quiero hablar sobre la cancelación de la reserva ',
      done: 'Reserva cancelada. Las fechas ya fueron liberadas. Si hubo un pago, nuestro equipo te contactará sobre el reembolso, según la Política de Cancelación.',
      fill: 'Completa el correo y el teléfono y marca la confirmación.', identity: 'Los datos no coinciden con la reserva. Usa el correo y el teléfono indicados al reservar.', channel: 'Esta reserva se hizo en otro sitio (Booking, Airbnb, Decolar o Expedia). La cancelación se hace allí.', gone: 'Esta reserva ya fue cancelada o no está activa.', notFound: 'No encontramos esta reserva. Revisa el código en tu correo.', team: 'Esta reserva debe cancelarla nuestro equipo. Escríbenos por WhatsApp.', fail: 'No pudimos completar esto ahora y tu reserva puede seguir vigente. Inténtalo de nuevo o escríbenos por WhatsApp.' }
  };
  var $ = function (id) { return document.getElementById(id); };
  var lang = (new URLSearchParams(location.search).get('lang') || navigator.language || 'pt').slice(0, 2).toLowerCase();
  if (!TX[lang]) lang = 'pt';
  var T = TX[lang], LOCALE = { pt: 'pt-BR', en: 'en-US', es: 'es' }[lang];
  var code = ((location.pathname.match(/^\/cancelar\/([a-z0-9]{4,16})\/?$/i) || [])[1] || '').toUpperCase();
  document.documentElement.lang = LOCALE; document.title = T.title + ' · 4let Homes';
  document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = T[el.getAttribute('data-t')]; });
  $('brand').href = 'https://www.f4let.com/' + lang;
  $('policy').href = 'https://www.f4let.com/' + lang + '/page/6a76bb54693dd40759d57741';
  $('wa').href = 'https://wa.me/5531996802468?text=' + encodeURIComponent(T.waText + code + '.');

  function msg(text, kind) { var m = $('message'); m.textContent = text; m.className = 'message ' + kind; m.hidden = false; $('cancel').hidden = true; m.focus(); }
  function day(s) { return new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(s + 'T12:00:00Z')); }
  function summary(r) {
    var box = $('summary'); box.textContent = '';
    var add = function (tag, cls, text, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; (parent || box).appendChild(e); return e; };
    add('h2', '', r.listing || T.booking); add('div', 'code', T.booking + ' ' + r.code);
    var dl = add('dl');
    [[T.checkIn, day(r.checkIn)], [T.checkOut, day(r.checkOut)], [T.guests, r.guests]].forEach(function (x) { var row = add('div', 'row', null, dl); add('dt', '', x[0], row); add('dd', '', x[1], row); });
  }
  function error(text) { $('error').textContent = text; $('error').hidden = false; }

  if (!code) { $('summary').hidden = true; msg(T.notFound, 'error'); return; }
  fetch('/api/reservation?code=' + code + '&lang=' + lang).then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); }).then(function (r) {
    $('help').hidden = false;
    if (r.s !== 200) { $('summary').hidden = true; msg(r.s === 404 ? T.notFound : T.fail, 'error'); return; }
    summary(r.j);
    if (r.j.state === 'channel') msg(T.channel, 'error');
    else if (r.j.state === 'unavailable') msg(T.gone, 'error');
    else $('cancel').hidden = false;
  }).catch(function () { $('summary').hidden = true; $('help').hidden = false; msg(T.fail, 'error'); });

  var busy = false;
  $('cancel').addEventListener('input', function (ev) { ev.target.removeAttribute('aria-invalid'); $('error').hidden = true; });
  $('cancel').addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (busy) return;
    $('error').hidden = true;
    var bad = ['email', 'phone', 'ok'].filter(function (id) { var no = !$(id).checkValidity() || (id === 'phone' && $(id).value.replace(/\D/g, '').length < 8); if (no) $(id).setAttribute('aria-invalid', 'true'); return no; });
    if (bad.length) { error(T.fill); $(bad[0]).focus(); return; }
    busy = true; $('send').disabled = true; $('send').textContent = T.sending;
    fetch('/api/cancel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: code, email: $('email').value, phone: $('phone').value, confirm: true }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (j) {
        if (j.canceled) msg(T.done, 'ok');
        else if (j.error === 'channel') msg(T.channel, 'error');
        else if (j.error === 'needs_team' || j.error === 'cancel_disabled') msg(T.team, 'error');
        else error(j.error === 'identity' ? T.identity : T.fail);
      })
      .catch(function () { error(T.fail); })
      .then(function () { busy = false; $('send').disabled = false; $('send').textContent = T.send; });
  });
})();
