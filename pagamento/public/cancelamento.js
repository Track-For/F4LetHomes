/* Área do hóspede: quando a Stays recusa o pedido de cancelamento ("Not enough access permissions"), mostra o que
   falta no idioma do hóspede e leva à página de cancelamento do checkout (ou ao WhatsApp). Só aparece se houver erro.
   Carregado pelo head_section da Stays (limite de 100 KB por template). Desfazer = apagar a linha que chama este arquivo. */
(function () {
  var TX = {
    pt: ['Falta um passo para cancelar', 'A sua reserva continua valendo até você confirmar na próxima página. Lá você cancela na hora com o e-mail e o telefone da reserva. O reembolso segue a Política de Cancelamento.', 'Falar no WhatsApp', 'Ver política de cancelamento', 'Fechar', 'Olá! Quero pedir o cancelamento da reserva ', 'Continuar o cancelamento'],
    en: ['One more step to cancel', 'Your booking is still valid until you confirm on the next page. There you can cancel right away with the email and phone used for the booking. The refund follows the Cancellation Policy.', 'Talk on WhatsApp', 'See cancellation policy', 'Close', 'Hello! I would like to request the cancellation of booking ', 'Continue cancelling'],
    es: ['Falta un paso para cancelar', 'Tu reserva sigue vigente hasta que confirmes en la próxima página. Allí cancelas al instante con el correo y el teléfono de la reserva. El reembolso sigue la Política de Cancelación.', 'Hablar por WhatsApp', 'Ver política de cancelación', 'Cerrar', '¡Hola! Quiero solicitar la cancelación de la reserva ', 'Continuar la cancelación']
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
    var go = el('a', btn + 'background:#2b231d;color:#fff', t[6]);
    go.href = 'https://pagamento.f4let.com/cancelar/' + code + '?lang=' + lang;
    var wa = el('a', btn + 'background:#fff;color:#2b231d', t[2]);
    wa.href = 'https://wa.me/5531996802468?text=' + encodeURIComponent(t[5] + code + '.'); wa.target = '_blank'; wa.rel = 'noopener';
    var pol = el('a', btn + 'background:#fff;color:#2b231d', t[3]);
    pol.href = '/' + lang + '/page/6a76bb54693dd40759d57741'; pol.target = '_blank'; pol.rel = 'noopener';
    var close = el('button', btn + 'background:none;border-color:transparent;color:#5f5348', t[4]);
    close.type = 'button';
    function shut() { wrap.remove(); document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') shut(); }
    close.onclick = shut; document.addEventListener('keydown', key);
    [go, wa, pol, close].forEach(function (b) { box.appendChild(b); });
    wrap.appendChild(box); document.body.appendChild(wrap); go.focus();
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
  // "Pedir cancelamento" da Stays só manda um pedido para a equipe e deixa a reserva ativa (visto na TO02J).
  // O clique abre o aviso que leva à página de cancelamento, antes de a Stays agir.
  document.addEventListener('click', function (e) {
    var r = route();
    if (!r || !e.target.closest || !e.target.closest('.btn-cancel-booking')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    show(r[1].toLowerCase(), r[2].toUpperCase());
  }, true);
  // Página de contato: é do sistema da Stays, sem campo de SEO, e sai com a descrição vazia (28/12/2026).
  var CONTACT = {
    pt: 'Fale com a 4let Homes sobre reservas por temporada em Natal, São Miguel do Gostoso, Cerro Corá, Belo Horizonte e Praia Grande. Atendimento por WhatsApp, e-mail ou formulário.',
    en: 'Contact 4let Homes about short-term rentals in Natal, São Miguel do Gostoso, Cerro Corá, Belo Horizonte and Praia Grande. Reach us by WhatsApp, email or contact form.',
    es: 'Habla con 4let Homes sobre alquileres de temporada en Natal, São Miguel do Gostoso, Cerro Corá, Belo Horizonte y Praia Grande. Atención por WhatsApp, correo o formulario.'
  };
  function describeContact() {
    var m = location.pathname.match(/^\/(pt|en|es)\/contact\/?$/i);
    if (!m) return;
    document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(function (t) {
      if (!t.content) t.content = CONTACT[m[1].toLowerCase()];
    });
  }
  function start() {
    requireNames();
    describeContact();
    new MutationObserver(function (list) {
      requireNames();
      list.forEach(function (m) { if (m.type === 'characterData') check(m.target); else m.addedNodes.forEach(check); });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
