/* Área do hóspede: quando a Stays recusa o pedido de cancelamento ("Not enough access permissions"), mostra o que
   aconteceu no idioma do hóspede e abre o WhatsApp da Central com a reserva preenchida. Só aparece se houver erro.
   Carregado pelo head_section da Stays (limite de 100 KB por template). Desfazer = apagar a linha que chama este arquivo. */
(function () {
  var TX = {
    pt: ['Seu pedido ainda não foi registrado', 'Não conseguimos registrar o cancelamento por esta tela, e a sua reserva continua valendo. Envie o pedido para a nossa Central pelo WhatsApp: a equipe confirma o recebimento e explica os próximos passos.', 'Pedir pelo WhatsApp', 'Ver política de cancelamento', 'Fechar', 'Olá! Quero pedir o cancelamento da reserva '],
    en: ['Your request has not been registered yet', 'We could not register the cancellation on this page, and your booking is still valid. Please send the request to our team on WhatsApp: they will confirm it and explain the next steps.', 'Request on WhatsApp', 'See cancellation policy', 'Close', 'Hello! I would like to request the cancellation of booking '],
    es: ['Tu solicitud aún no fue registrada', 'No pudimos registrar la cancelación en esta página y tu reserva sigue vigente. Envía la solicitud a nuestra Central por WhatsApp: el equipo confirma la recepción y explica los próximos pasos.', 'Solicitar por WhatsApp', 'Ver política de cancelación', 'Cerrar', '¡Hola! Quiero solicitar la cancelación de la reserva ']
  };
  var ERR = /not enough access permissions/i;
  function route() { return location.pathname.match(/^\/customer\/(pt|en|es)\/reservation\/([a-z0-9]{4,16})(?:\/|$)/i); }
  function el(tag, css, text) { var e = document.createElement(tag); e.style.cssText = css; if (text) e.textContent = text; return e; }
  function show(lang, code) {
    if (document.getElementById('f4let-cancel-help')) return;
    var t = TX[lang];
    var wrap = el('div', 'position:fixed;inset:0;z-index:2147483000;background:rgba(43,35,29,.55);display:flex;align-items:center;justify-content:center;padding:20px');
    wrap.id = 'f4let-cancel-help';
    var box = el('div', 'background:#fff;color:#2b231d;max-width:460px;width:100%;padding:28px;font-family:Jost,system-ui,sans-serif;font-size:16px;line-height:1.5');
    box.setAttribute('role', 'alertdialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', t[0]);
    var btn = 'display:flex;align-items:center;justify-content:center;min-height:48px;width:100%;margin-top:12px;border:1px solid #2b231d;font:inherit;font-size:15px;text-decoration:none;cursor:pointer;';
    box.appendChild(el('p', 'font-size:22px;line-height:1.25;margin:0 0 10px', t[0]));
    box.appendChild(el('p', 'margin:0 0 12px;color:#5f5348', t[1]));
    var wa = el('a', btn + 'background:#2b231d;color:#fff', t[2]);
    wa.href = 'https://wa.me/5531996802468?text=' + encodeURIComponent(t[5] + code + '.'); wa.target = '_blank'; wa.rel = 'noopener';
    var pol = el('a', btn + 'background:#fff;color:#2b231d', t[3]);
    pol.href = '/' + lang + '/page/6a76bb54693dd40759d57741'; pol.target = '_blank'; pol.rel = 'noopener';
    var close = el('button', btn + 'background:none;border-color:transparent;color:#5f5348', t[4]);
    close.type = 'button';
    function shut() { wrap.remove(); document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') shut(); }
    close.onclick = shut; document.addEventListener('keydown', key);
    [wa, pol, close].forEach(function (b) { box.appendChild(b); });
    wrap.appendChild(box); document.body.appendChild(wrap); wa.focus();
  }
  function check(node) {
    var r = route();
    if (!r || !ERR.test(node.textContent || '')) return;
    var target = node.nodeType === 1 ? node : node.parentElement;
    // Esconde só o aviso em inglês, nunca um bloco grande da página.
    if (target && target.textContent.trim().length < 80) target.style.display = 'none';
    show(r[1].toLowerCase(), r[2].toUpperCase());
  }
  // Reserva: nome e sobrenome do hóspede principal obrigatórios já no formulário (28/12/2026). A Stays só reclamava
  // no fim, em inglês. Os outros campos dela já são obrigatórios; os que ela não tem ficam na página de pagamento.
  function requireNames() {
    if (!/^\/customer\/(pt|en|es)\/booking(?:\/|$)/i.test(location.pathname)) return;
    ['firstname', 'lastname'].forEach(function (id) {
      var i = document.querySelector('#booking-guest-address-information-form #' + id);
      if (i && !i.required) i.required = true;
    });
  }
  function start() {
    requireNames();
    new MutationObserver(function (list) {
      requireNames();
      list.forEach(function (m) { if (m.type === 'characterData') check(m.target); else m.addedNodes.forEach(check); });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
