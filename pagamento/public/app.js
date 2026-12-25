(function () {
  'use strict';

  // ---------- idioma ----------
  var params = new URLSearchParams(location.search);
  var lang = (params.get('lang') || document.documentElement.lang || navigator.language || 'pt').slice(0, 2).toLowerCase();
  if (['pt', 'en', 'es'].indexOf(lang) < 0) lang = 'pt';
  var LOCALE = { pt: 'pt-BR', en: 'en-US', es: 'es-AR' }[lang];

  var T = {
    pt: {
      slow: 'Seu pagamento foi aprovado e suas datas estão guardadas. A confirmação está demorando um pouco mais. Não pague de novo: a confirmação chega por e-mail.',
      contact: 'Falar com a 4let Homes', contactText: function (c) { return 'Olá! Paguei a reserva ' + c + ' e quero acompanhar a confirmação.'; },
      paidPix: 'Pago no Pix', paidCard: 'Pago no cartão', discount: 'Desconto do Pix', balance: 'Saldo a pagar',
      checkInInstructionsTitle: 'Instruções de check-in',
      checkInInstructions: 'Informe seu horário de chegada à 4let Homes e confira se seus dados de contato estão corretos. Se precisar chegar fora do horário combinado, avise a Central de Reservas ou o concierge com antecedência. O link para o check-in online é enviado após a confirmação do pagamento integral.',
      policy: 'Política de cancelamento',
      pixCode: 'Pix copia e cola',
      confirming: 'Pagamento aprovado. Estamos confirmando sua reserva.',
      waitingPayment: 'Aguardando a aprovação do pagamento.',
      secure: 'Pagamento seguro', title: 'Pagamento da reserva',
      lead: 'Confira os dados e escolha como pagar. A reserva é confirmada assim que o pagamento for aprovado.',
      testMode: 'Modo de teste: nenhum valor real será cobrado.',
      doneTitle: 'Reserva confirmada', doneText: 'Recebemos o seu pagamento. Você vai receber a confirmação por e-mail.',
      backSite: 'Voltar ao site', footer: 'Pagamento processado pelo Mercado Pago. A 4let Homes não armazena os dados do seu cartão.',
      reservation: 'Reserva', checkin: 'Check-in', checkout: 'Checkout', guests: 'Hóspedes', paid: 'Já pago', due: 'A pagar',
      pix: function (pc) { return 'No Pix (' + pc + '% de desconto)'; },
      nights: function (n) { return n === 1 ? '1 noite' : n + ' noites'; },
      noCode: 'Link de pagamento incompleto. Use o link que recebeu ao reservar ou fale com a gente.',
      notFound: 'Não encontramos esta reserva. Confira o link ou fale com a gente.',
      alreadyPaid: 'Esta reserva já está paga. Obrigado!',
      unavailable: 'Esta reserva não está disponível para pagamento (pode ter sido cancelada). Fale com a gente.',
      channel: 'Esta reserva foi feita por outro site (Airbnb, Booking, Expedia...). O pagamento é feito por lá. Dúvidas? Fale com a gente.',
      loadError: 'Não foi possível carregar o pagamento agora. Tente de novo em alguns minutos.',
      refused: 'O pagamento não foi aprovado. Confira os dados ou tente outro cartão ou o Pix.',
      waitingPix: 'Assim que o Pix for pago, esta página confirma a sua reserva sozinha.',
      retry: 'Tentar outra forma de pagamento',
      timer: 'Tempo para pagar',
      timerNote: function (n) { return 'Sua pré-reserva fica guardada por ' + n + ' minutos. Depois disso, as datas voltam a ficar disponíveis para outros hóspedes.'; },
      expired: function (n) { return 'O prazo de ' + n + ' minutos para pagar acabou e a pré-reserva será cancelada. Se ainda quiser essas datas, faça uma nova reserva no site.'; },
      refunded: 'Este pagamento chegou depois que a pré-reserva foi cancelada e foi devolvido integralmente. Se ainda quiser essas datas, faça uma nova reserva no site.',
    },
    en: {
      slow: 'Your payment was approved and your dates are held. The confirmation is taking a little longer. Please do not pay again: you will get the confirmation by e-mail.',
      contact: 'Contact 4let Homes', contactText: function (c) { return 'Hello! I paid for booking ' + c + ' and would like to follow the confirmation.'; },
      paidPix: 'Paid with Pix', paidCard: 'Paid by card', discount: 'Pix discount', balance: 'Balance due',
      checkInInstructionsTitle: 'Check-in instructions',
      checkInInstructions: 'Let 4let Homes know when you expect to arrive and check that your contact details are correct. If you need to arrive outside the agreed time, contact the reservations team or concierge in advance. We send the online check-in link after confirming full payment.',
      policy: 'Cancellation policy',
      pixCode: 'Pix copy and paste',
      confirming: 'Payment approved. We are confirming your booking.',
      waitingPayment: 'Waiting for payment approval.',
      secure: 'Secure payment', title: 'Booking payment',
      lead: 'Check the details and choose how to pay. Your booking is confirmed as soon as the payment is approved.',
      testMode: 'Test mode: no real money will be charged.',
      doneTitle: 'Booking confirmed', doneText: 'We received your payment. You will get a confirmation by e-mail.',
      backSite: 'Back to the website', footer: 'Payment processed by Mercado Pago. 4let Homes does not store your card details.',
      reservation: 'Booking', checkin: 'Check-in', checkout: 'Check-out', guests: 'Guests', paid: 'Already paid', due: 'Amount due',
      pix: function (pc) { return 'With Pix (' + pc + '% off)'; },
      nights: function (n) { return n === 1 ? '1 night' : n + ' nights'; },
      noCode: 'Incomplete payment link. Use the link you received when booking or contact us.',
      notFound: 'We could not find this booking. Check the link or contact us.',
      alreadyPaid: 'This booking is already paid. Thank you!',
      unavailable: 'This booking cannot be paid (it may have been cancelled). Please contact us.',
      channel: 'This booking was made on another website (Airbnb, Booking, Expedia...). Please pay there. Questions? Contact us.',
      loadError: 'We could not load the payment right now. Please try again in a few minutes.',
      refused: 'The payment was not approved. Check the details or try another card or Pix.',
      waitingPix: 'As soon as the Pix is paid, this page will confirm your booking automatically.',
      retry: 'Try another payment method',
      timer: 'Time left to pay',
      timerNote: function (n) { return 'Your pre-booking is held for ' + n + ' minutes. After that, the dates become available to other guests again.'; },
      expired: function (n) { return 'The ' + n + '-minute payment window has ended and the pre-booking will be cancelled. If you still want these dates, please make a new booking on the website.'; },
      refunded: 'This payment arrived after the pre-booking was cancelled and has been fully refunded. If you still want these dates, please make a new booking on the website.',
    },
    es: {
      slow: 'Tu pago fue aprobado y tus fechas están guardadas. La confirmación está tardando un poco más. No pagues de nuevo: la confirmación llegará por correo electrónico.',
      contact: 'Hablar con 4let Homes', contactText: function (c) { return '¡Hola! Pagué la reserva ' + c + ' y quiero seguir la confirmación.'; },
      paidPix: 'Pagado con Pix', paidCard: 'Pagado con tarjeta', discount: 'Descuento de Pix', balance: 'Saldo a pagar',
      checkInInstructionsTitle: 'Instrucciones de check-in',
      checkInInstructions: 'Informa a 4let Homes de tu hora de llegada y comprueba que tus datos de contacto sean correctos. Si necesitas llegar fuera del horario acordado, avisa con antelación a la Central de Reservas o al conserje. Recibirás el enlace para el check-in en línea después de que se confirme el pago completo.',
      policy: 'Política de cancelación',
      pixCode: 'Código Pix para copiar',
      confirming: 'Pago aprobado. Estamos confirmando tu reserva.',
      waitingPayment: 'Estamos esperando la aprobación del pago.',
      secure: 'Pago seguro', title: 'Pago de la reserva',
      lead: 'Revisa los datos y elige cómo pagar. La reserva se confirma en cuanto se apruebe el pago.',
      testMode: 'Modo de prueba: no se cobrará ningún valor real.',
      doneTitle: 'Reserva confirmada', doneText: 'Recibimos tu pago. Recibirás la confirmación por correo electrónico.',
      backSite: 'Volver al sitio', footer: 'Pago procesado por Mercado Pago. 4let Homes no almacena los datos de tu tarjeta.',
      reservation: 'Reserva', checkin: 'Check-in', checkout: 'Check-out', guests: 'Huéspedes', paid: 'Ya pagado', due: 'A pagar',
      pix: function (pc) { return 'Con Pix (' + pc + '% de descuento)'; },
      nights: function (n) { return n === 1 ? '1 noche' : n + ' noches'; },
      noCode: 'Enlace de pago incompleto. Usa el enlace que recibiste al reservar o contáctanos.',
      notFound: 'No encontramos esta reserva. Revisa el enlace o contáctanos.',
      alreadyPaid: 'Esta reserva ya está pagada. ¡Gracias!',
      unavailable: 'Esta reserva no está disponible para pago (puede haber sido cancelada). Contáctanos.',
      channel: 'Esta reserva se hizo en otro sitio (Airbnb, Booking, Expedia...). El pago se hace allí. ¿Dudas? Contáctanos.',
      loadError: 'No fue posible cargar el pago ahora. Inténtalo de nuevo en unos minutos.',
      refused: 'El pago no fue aprobado. Revisa los datos o prueba otra tarjeta o Pix.',
      waitingPix: 'En cuanto se pague el Pix, esta página confirmará tu reserva automáticamente.',
      retry: 'Probar otro medio de pago',
      timer: 'Tiempo para pagar',
      timerNote: function (n) { return 'Tu prerreserva se guarda durante ' + n + ' minutos. Después, las fechas vuelven a estar disponibles para otros huéspedes.'; },
      expired: function (n) { return 'El plazo de ' + n + ' minutos para pagar terminó y la prerreserva será cancelada. Si todavía quieres estas fechas, haz una nueva reserva en el sitio.'; },
      refunded: 'Este pago llegó después de que se cancelara la prerreserva y fue devuelto en su totalidad. Si todavía quieres estas fechas, haz una nueva reserva en el sitio.',
    },
  }[lang];

  document.documentElement.lang = LOCALE;
  document.title = T.title + ' · 4let Homes';
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var v = T[el.getAttribute('data-i18n')];
    if (typeof v === 'string') el.textContent = v;
  });

  // ---------- utilidades ----------
  var $ = function (id) { return document.getElementById(id); };
  var money = function (v, cur) { return new Intl.NumberFormat(LOCALE, { style: 'currency', currency: cur || 'BRL' }).format(v); };
  var date = function (iso) {
    var p = String(iso || '').split('-');
    if (p.length !== 3) return iso || '';
    return new Intl.DateTimeFormat(LOCALE, { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' })
      .format(new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])));
  };
  var nights = function (a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; };
  function msg(text, kind) { var m = $('message'); m.textContent = text; m.className = 'message' + (kind ? ' ' + kind : ''); m.hidden = !text; }
  function getJson(url) { return fetch(url, { headers: { Accept: 'application/json' } }).then(function (r) { return r.json().then(function (j) { j._status = r.status; return j; }); }); }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
  }

  // ---------- código da reserva: /r/CODIGO ou ?r=CODIGO ----------
  var m = location.pathname.match(/\/r\/([A-Za-z0-9]{4,16})\/?$/);
  var code = (m ? m[1] : params.get('r') || '').toUpperCase();

  var cfg, resv, bricks, paymentBrick, pollTimer, countdownTimer, expired = false, approved = false;

  // ---------- prazo para pagar ----------
  // A Stays guarda a pré-reserva por 15 min (PAYMENT_WINDOW_MINUTES). A API da Stays só informa a DATA de criação,
  // sem a hora, então o contador começa na primeira vez que o hóspede abre esta página (logo depois de reservar)
  // e continua de onde parou se ele recarregar. Quem cancela a reserva de fato é a Stays.
  function windowMinutes() { return (cfg && cfg.paymentWindowMinutes) || 15; }
  function deadline() {
    var key = 'p4l-start-' + code, start = Date.now();
    try {
      var saved = Number(localStorage.getItem(key));
      if (saved > 0 && saved <= Date.now()) start = saved; else localStorage.setItem(key, String(start));
    } catch (e) {}
    return start + windowMinutes() * 60000;
  }
  function stopCountdown() { clearInterval(countdownTimer); $('countdown').hidden = true; }
  // Prazo zerado: antes de dizer que expirou, pergunta ao servidor (que confere no Mercado Pago e na Stays).
  function deadlineReached() {
    clearInterval(countdownTimer);
    if (approved || expired) return;
    checkPaid().then(function (paid) { if (!paid && !approved) expire(); }).catch(function () { if (!approved) expire(); });
  }
  function checkPaid() {
    return getJson('/api/reservation?code=' + encodeURIComponent(code) + '&lang=' + lang).then(function (r) {
      if (r._status !== 200) throw new Error('reservation');
      if (r.state !== 'paid' && r.state !== 'confirming') return false;
      showApproved(r);
      return true;
    });
  }
  // Pagamento aprovado: some contador e formas de pagamento, e nada mais pode dizer que expirou.
  function markApproved() {
    approved = true;
    expired = false;
    stopCountdown();
    if (paymentBrick) { Promise.resolve(paymentBrick.unmount()).catch(console.error); paymentBrick = null; }
    ['review', 'paymentBrick_container', 'pix-instructions', 'statusScreenBrick_container'].forEach(function (id) { $(id).hidden = true; });
    var back = $('expired-back'); if (back) back.remove();
  }
  function showApproved(r) {
    markApproved();
    if (r.payment && !lastPay) lastPay = { id: r.payment.id, method: r.payment.method === 'pix' ? 'bank_transfer' : 'card' };
    var due = resv.due;
    resv = r;
    if (r.state === 'paid') { if (due > 0) resv.charged = due; renderSummary(r); showDone(); return; }
    msg(T.slow, 'ok');
    contactButton();
    if (r.payment) poll(r.payment.id);
  }
  function contactButton() {
    if ($('contact-4let')) return;
    var a = document.createElement('a');
    a.id = 'contact-4let'; a.className = 'btn'; a.target = '_blank'; a.rel = 'noopener';
    a.href = 'https://wa.me/5531996802468?text=' + encodeURIComponent(T.contactText(code));
    a.textContent = T.contact;
    $('message').insertAdjacentElement('afterend', a);
  }
  function expire() {
    if (expired || approved) return;
    expired = true;
    stopCountdown();
    if (paymentBrick) Promise.resolve(paymentBrick.unmount()).catch(console.error);
    $('review').hidden = true;
    $('paymentBrick_container').hidden = true;
    $('pix-instructions').hidden = true;
    $('statusScreenBrick_container').hidden = true;
    msg(T.expired(windowMinutes()), 'error');
    backToSite();
    // Se um Pix já foi gerado, a consulta continua: pago antes de a Stays cancelar, a reserva é confirmada;
    // depois, o servidor cancela o Pix ou devolve o pagamento.
  }
  function backToSite() {
    if ($('expired-back')) return;
    var a = document.createElement('a');
    a.id = 'expired-back';
    a.className = 'btn';
    a.href = ((cfg && cfg.siteUrl) || 'https://www.f4let.com') + '/' + lang;
    a.textContent = T.backSite;
    $('message').insertAdjacentElement('afterend', a);
  }
  function startCountdown() {
    var end = deadline();
    $('countdown-note').textContent = T.timerNote(windowMinutes());
    $('countdown').hidden = false;
    function tick() {
      var left = Math.max(0, Math.round((end - Date.now()) / 1000));
      $('countdown-time').textContent = Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2);
      $('countdown').classList.toggle('late', left <= 120);
      if (left === 0) deadlineReached();
    }
    tick();
    clearInterval(countdownTimer);
    if (end > Date.now()) countdownTimer = setInterval(tick, 1000);
  }

  function settled(r) { return r.state === 'paid' || r.state === 'confirming'; }
  function paidRows(r) {
    if (!r.payment) return '';
    var row = function (k, v) { return '<div class="row"><dt>' + esc(k) + '</dt><dd>' + esc(money(v, r.currency)) + '</dd></div>'; };
    return row(r.payment.method === 'pix' ? T.paidPix : T.paidCard, r.payment.amount) + (r.payment.discount > 0 ? row(T.discount, r.payment.discount) : '');
  }
  function renderSummary(r) {
    var n = nights(r.checkIn, r.checkOut);
    var html = '<h2>' + esc(r.listing || T.reservation) + '</h2>' +
      '<div class="code">' + esc(T.reservation) + ' ' + esc(r.code) + '</div><dl>' +
      '<div class="row"><dt>' + T.checkin + '</dt><dd>' + esc(date(r.checkIn)) + (r.checkInTime ? ' · ' + esc(r.checkInTime) : '') + '</dd></div>' +
      '<div class="row"><dt>' + T.checkout + '</dt><dd>' + esc(date(r.checkOut)) + (r.checkOutTime ? ' · ' + esc(r.checkOutTime) : '') + (n > 0 ? ' · ' + esc(T.nights(n)) : '') + '</dd></div>' +
      '<div class="row"><dt>' + T.guests + '</dt><dd>' + esc(r.guests) + '</dd></div>' +
      (r.paid > 0 && !r.payment ? '<div class="row"><dt>' + T.paid + '</dt><dd>' + esc(money(r.paid, r.currency)) + '</dd></div>' : '') +
      paidRows(r) +
      '</dl><div class="total"><span>' + (settled(r) ? T.balance : T.due) + '</span><strong>' + esc(money(settled(r) ? 0 : Math.max(r.due, 0), r.currency)) + '</strong></div>';
    var pc = cfg && cfg.pixDiscountPercent;
    if (pc > 0 && r.due > 0 && !settled(r)) html += '<div class="pix-off"><span>' + esc(T.pix(pc)) + '</span><strong>' + esc(money(Math.round(r.due * (100 - pc)) / 100, r.currency)) + '</strong></div>';
    $('summary').innerHTML = html;
  }

  // GTM: evento de compra, uma vez por pagamento aprovado nesta pagina (nao dispara em reserva ja paga)
  var lastPay = null;
  function trackPurchase() {
    if (!lastPay || !resv) return;
    var key = 'p4l-purchase-' + lastPay.id;
    try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch (e) {}
    var pix = lastPay.method === 'bank_transfer';
    var pc = (cfg && cfg.pixDiscountPercent) || 0;
    var full = resv.charged || resv.due;
    var value = resv.payment ? resv.payment.amount : pix && pc > 0 ? Math.round(full * (100 - pc)) / 100 : full;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({
      event: 'purchase',
      ecommerce: {
        transaction_id: String(lastPay.id), value: value, currency: resv.currency || 'BRL',
        payment_type: pix ? 'pix' : 'card',
        items: [{ item_id: resv.code, item_name: resv.listing || 'Reserva', price: value, quantity: 1 }],
      },
    });
  }

  function showDone() {
    trackPurchase();
    clearInterval(pollTimer);
    markApproved();
    var c = $('contact-4let'); if (c) c.remove();
    $('paymentBrick_container').innerHTML = '';
    $('pix-instructions').hidden = true;
    $('statusScreenBrick_container').hidden = true;
    msg('');
    $('done').hidden = false;
  }

  function retryButton() {
    var b = document.createElement('a');
    b.href = location.pathname + location.search;
    b.className = 'btn';
    b.style.marginTop = '18px';
    b.textContent = T.retry;
    $('statusScreenBrick_container').appendChild(b);
  }

  function poll(paymentId) {
    var tries = 0, waiting = 0;
    clearInterval(pollTimer);
    pollTimer = setInterval(function () {
      if (++tries > 360) return clearInterval(pollTimer); // 30 min
      getJson('/api/payment-status?code=' + encodeURIComponent(code) + '&id=' + encodeURIComponent(paymentId))
        .then(function (s) {
          if (s.refunded) { clearInterval(pollTimer); markApproved(); stopCountdown(); $('pix-instructions').hidden = true; msg(T.refunded, 'error'); backToSite(); return; }
          if (s.expired) { clearInterval(pollTimer); expired = false; expire(); return; }
          if (s.status === 'approved' && s.confirmed) finish();
          else if (s.status === 'approved') {
            markApproved();
            // Resumo sem "a pagar" enquanto a baixa não termina.
            if (++waiting === 1) getJson('/api/reservation?code=' + encodeURIComponent(code) + '&lang=' + lang).then(function (r) { if (r._status === 200 && settled(r)) renderSummary(r); }).catch(console.error);
            if (waiting < 6) msg(T.confirming); // ~30 s
            else { msg(T.slow, 'ok'); contactButton(); }
          }
          else if (['rejected', 'cancelled', 'refunded', 'charged_back'].indexOf(s.status) >= 0) { clearInterval(pollTimer); $('pix-instructions').hidden = true; msg(expired ? T.expired(windowMinutes()) : T.refused, 'error'); if (!expired) retryButton(); }
        })
        .catch(function () {});
    }, 5000);
  }

  // Depois da baixa, relê a reserva para o resumo mostrar o valor pago, o desconto e o saldo zero.
  function finish() {
    checkPaid().then(function (paid) { if (!paid) showDone(); }).catch(showDone);
  }

  function showStatus(payment) {
    var status = payment.status;
    $('review').hidden = true;
    if (paymentBrick) Promise.resolve(paymentBrick.unmount()).catch(console.error);
    $('paymentBrick_container').hidden = true;
    if (status === 'rejected' || status === 'cancelled') {
      msg(T.refused, 'error');
      retryButton();
      return;
    }
    if (status === 'approved') {
      markApproved();
      if (payment.confirmed) { finish(); return; }
      msg(T.confirming);
    } else if (payment.pix && !expired) {
      $('pix-qr').src = 'data:image/png;base64,' + payment.pix.qrImage;
      $('pix-code').value = payment.pix.code;
      $('pix-instructions').hidden = false;
      msg(T.waitingPix);
    } else {
      msg(T.waitingPayment);
      bricks.create('statusScreen', 'statusScreenBrick_container', {
        initialization: { paymentId: payment.id },
        callbacks: { onReady: function () {}, onError: console.error },
      }).catch(console.error);
    }
    poll(payment.id);
  }

  function mountPayment() {
    var attemptId = uuid();
    return bricks.create('payment', 'paymentBrick_container', {
      initialization: { amount: resv.due },
      customization: {
        paymentMethods: { creditCard: 'all', debitCard: 'all', bankTransfer: ['pix'], maxInstallments: cfg.maxInstallments },
        visual: {
          style: {
            theme: 'default',
            customVariables: {
              baseColor: '#2b231d', baseColorFirstVariant: '#4a3f36', baseColorSecondVariant: '#7a6d61',
              textPrimaryColor: '#2b231d', textSecondaryColor: '#7a6d61', outlinePrimaryColor: '#e4dccf',
              formBackgroundColor: '#ffffff', borderRadiusSmall: '0px', borderRadiusMedium: '0px',
              borderRadiusLarge: '0px', borderRadiusFull: '0px', fontWeightNormal: '400', fontWeightSemiBold: '500',
            },
          },
        },
      },
      callbacks: {
        onReady: function () {},
        onError: function (e) {
          console.error('brick', e);
          if (e && e.type === 'critical') msg(T.loadError, 'error');
        },
        onSubmit: function (data) {
          if (expired || approved) return Promise.reject(new Error('expired'));
          msg('');
          return fetch('/api/process-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: code, selectedPaymentMethod: data.selectedPaymentMethod, formData: data.formData, attemptId: attemptId }),
          })
            .then(function (r) { return r.json().then(function (j) { j._status = r.status; return j; }); })
            .then(function (j) {
              if (j._status === 409 && j.error === 'already_paid') { finish(); return; }
              if (j._status === 409 && j.error === 'reservation_unavailable') { expired = false; expire(); return; }
              if (j._status !== 200 || !j.id) { attemptId = uuid(); msg(T.refused, 'error'); throw new Error(j.error || 'payment_failed'); }
              lastPay = { id: j.id, method: data.selectedPaymentMethod };
              showStatus(j);
            });
        },
      },
    }).then(function (b) { paymentBrick = b; });
  }

  function start() {
    $('brand').href = 'https://www.f4let.com/' + lang;
    if (!code) { $('summary').hidden = true; msg(T.noCode, 'error'); return; }

    Promise.all([getJson('/api/config'), getJson('/api/reservation?code=' + encodeURIComponent(code) + '&lang=' + lang)])
      .then(function (out) {
        cfg = out[0]; resv = out[1];
        if (cfg._status !== 200) throw new Error('config');
        if (cfg.siteUrl) { $('brand').href = cfg.siteUrl + '/' + lang; $('back-site').href = cfg.siteUrl + '/' + lang; }
        if (cfg.testMode) $('test-banner').hidden = false;
        if (resv._status === 404 || resv._status === 400) { $('summary').hidden = true; msg(T.notFound, 'error'); return; }
        if (resv._status !== 200) throw new Error('reservation');
        renderSummary(resv);
        if (resv.state === 'confirming') { showApproved(resv); return; }
        if (resv.state === 'paid') { msg(T.alreadyPaid, 'ok'); return; }
        if (resv.state === 'channel') { msg(T.channel, 'error'); return; }
        if (resv.state !== 'payable') { msg(T.unavailable, 'error'); return; }
        $('policy').href = new URL('/' + lang + '/page/6a76bb54693dd40759d57741', cfg.siteUrl || 'https://www.f4let.com');
        $('review').hidden = false;
        // Só a pré-reserva tem prazo. Prazo já vencido: nem mostra as formas de pagamento.
        if (resv.hold) {
          startCountdown();
          if (deadline() <= Date.now()) { $('review').hidden = true; return; }
        }
        // Revisão e pagamento na mesma tela (14/12/2026): as instruções de check-in e a política ficam acima
        // das formas de pagamento, sem o clique extra em "Continuar para pagamento". O contador já está correndo.
        try {
          bricks = new window.MercadoPago(cfg.publicKey, { locale: LOCALE }).bricks();
          mountPayment().catch(function (e) { console.error(e); msg(T.loadError, 'error'); });
        } catch (e) {
          console.error(e);
          msg(T.loadError, 'error');
        }
      })
      .catch(function (e) { console.error(e); msg(T.loadError, 'error'); });
  }

  start();
})();
