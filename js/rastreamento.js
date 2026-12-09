/* Portal da Iniciação Xamânica 2027 — rastreamento com consentimento (LGPD)
 *
 * - Nada de Google Analytics / Meta Pixel é carregado antes de o visitante aceitar.
 * - Os IDs ficam em js/config.js → PORTAL_CONFIG.rastreamento.
 * - Clique em botão de inscrição = INTENÇÃO, nunca venda. A venda (Purchase) só deve
 *   ser enviada quando o pagamento for confirmado (webhook → API de Conversões),
 *   fora desta página.
 * - Cada evento recebe um event_id (usado pelo Pixel e reaproveitável na API de
 *   Conversões para deduplicar).
 */
(function () {
  'use strict';
  var CFG = window.PORTAL_CONFIG || {};
  var R = CFG.rastreamento || {};
  var CHAVE = 'portal_consentimento';

  var ID_META = /^\d{10,20}$/.test(R.metaPixelId || '') ? R.metaPixelId : '';
  var ID_GA4 = /^G-[A-Z0-9]{6,14}$/.test(R.ga4Id || '') ? R.ga4Id : '';
  var ID_GTM = /^GTM-[A-Z0-9]{4,10}$/.test(R.gtmId || '') ? R.gtmId : '';

  var carregado = false;
  var pendentes = []; // só eventos "de estado" (ex.: oferta vista) que aconteceram antes do aceite

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  /* ---------- Consentimento ---------- */
  function lerEscolha() {
    try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
  }
  function gravarEscolha(v) {
    try { localStorage.setItem(CHAVE, v); } catch (e) {}
  }

  /* ---------- Carregamento dos scripts (somente após aceite) ---------- */
  function injetar(src) {
    var s = document.createElement('script');
    s.async = true; s.src = src;
    document.head.appendChild(s);
  }

  /* ---------- Identificadores para ligar o anúncio à matrícula ----------
   * Só existem depois do aceite. São repassados à página de inscrição (outro domínio),
   * onde os cookies _fbp/_fbc não chegam sozinhos. Nada pessoal: valores aleatórios. */
  function lerCookie(nome) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + nome + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function idVisitante() {
    var k = 'portal_eid', v = '';
    try { v = localStorage.getItem(k) || ''; } catch (e) {}
    if (!v) {
      v = novoId().replace(/-/g, '');
      try { localStorage.setItem(k, v); } catch (e) {}
    }
    return v;
  }
  function identificadores() {
    if (!carregado) return {};
    var o = { eid: idVisitante() };
    var fbp = lerCookie('_fbp'), fbc = lerCookie('_fbc');
    if (!fbc) {
      try {
        var cl = new URLSearchParams(location.search).get('fbclid') || sessionStorage.getItem('fbclid');
        if (cl) fbc = 'fb.1.' + Date.now() + '.' + cl;
      } catch (e) {}
    }
    if (fbp) o.fbp = fbp;
    if (fbc) o.fbc = fbc;
    return o;
  }

  function carregarMeta() {
    if (!ID_META || window.fbq) return;
    /* Código-base padrão do Pixel, sem <script> inline (compatível com CSP). */
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = true; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', ID_META, { external_id: idVisitante() });
    window.fbq('track', 'PageView', {}, { eventID: novoId() });
  }

  function carregarGoogle() {
    if (ID_GTM) {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      injetar('https://www.googletagmanager.com/gtm.js?id=' + ID_GTM);
    }
    if (ID_GA4) {
      gtag('js', new Date());
      gtag('config', ID_GA4);
      injetar('https://www.googletagmanager.com/gtag/js?id=' + ID_GA4);
    }
  }

  function carregar() {
    if (carregado) return;
    carregado = true;
    carregarMeta();
    carregarGoogle();
    var fila = pendentes.slice(); pendentes = [];
    fila.forEach(function (p) { despachar(p.nome, p.dados); });
  }

  /* ---------- Funil: nomes internos → Meta Pixel e GA4 ----------
   * Meta  : PageView · ViewContent (oferta vista) · InitiateCheckout (clique no botão de inscrição) · Contact
   * GA4   : page_view · view_item · click_inscricao · click_whatsapp
   * Purchase / purchase NÃO são enviados daqui (ver aviso no topo).
   */
  var MODALIDADE = {
    click_pix_avista: 'pix-a-vista',
    click_pix_parcelado: 'pix-parcelado',
    click_cartao: 'cartao'
  };
  var NOME_OFERTA = 'Iniciação Xamânica 2027';

  function novoId() {
    var r = '';
    try {
      var a = new Uint32Array(2); crypto.getRandomValues(a); r = a[0].toString(36) + a[1].toString(36);
    } catch (e) { r = Math.random().toString(36).slice(2, 12); }
    return Date.now().toString(36) + '-' + r;
  }

  function despachar(nome, dados) {
    var id = dados.event_id;
    var fbq = window.fbq, mod = MODALIDADE[nome];
    if (nome === 'oferta_visualizada') {
      if (fbq && ID_META) fbq('track', 'ViewContent', { content_ids: ['iniciacao-2027'], content_type: 'product' }, { eventID: id });
      if (ID_GA4) gtag('event', 'view_item', { items: [{ item_id: 'iniciacao-xamanica-2027', item_name: NOME_OFERTA }] });
    } else if (mod) {
      /* Evento padrão (a Meta bloqueou o evento personalizado "CliqueInscricao"). É intenção, não compra. */
      if (fbq && ID_META) fbq('track', 'InitiateCheckout', { content_ids: ['iniciacao-2027'], content_type: 'product', content_category: mod }, { eventID: id });
      if (ID_GA4) gtag('event', 'click_inscricao', { modalidade: mod, event_id: id });
    } else if (nome === 'click_whatsapp_hero') {
      if (fbq && ID_META) fbq('track', 'Contact', {}, { eventID: id });
      if (ID_GA4) gtag('event', 'click_whatsapp', { local: 'hero', event_id: id });
    } else if (ID_GA4) {
      /* demais eventos (cta_investimento, video_play, faq_abrir…): só GA4 */
      var p = {};
      Object.keys(dados).forEach(function (k) { if (k !== 'event') p[k] = dados[k]; });
      gtag('event', nome, p);
    }
  }

  /* Chamado por js/main.js. Devolve o event_id e o grava em `dados`. */
  function enviar(nome, dados) {
    dados.event_id = novoId();
    if (MODALIDADE[nome]) dados.modalidade = MODALIDADE[nome];
    if (carregado) despachar(nome, dados);
    else if (nome === 'oferta_visualizada' && lerEscolha() !== 'recusado') pendentes.push({ nome: nome, dados: dados });
    return dados.event_id;
  }

  /* ---------- Faixa de consentimento ---------- */
  function iniciarFaixa() {
    var faixa = document.getElementById('consent');
    var escolha = lerEscolha();
    if (escolha === 'aceito') { carregar(); }
    if (!faixa) return;

    function fechar() { faixa.hidden = true; }
    function abrir() { faixa.hidden = false; var b = faixa.querySelector('[data-consent="aceitar"]'); if (b) b.focus({ preventScroll: true }); }

    if (!escolha) { faixa.hidden = false; }

    faixa.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-consent]') : null;
      if (!b) return;
      var anterior = lerEscolha();
      if (b.getAttribute('data-consent') === 'aceitar') {
        gravarEscolha('aceito'); fechar(); carregar();
      } else {
        gravarEscolha('recusado'); fechar(); pendentes = [];
        if (anterior === 'aceito' || carregado) location.reload(); // descarrega os scripts já ativos
      }
    });

    /* Links "Preferências de cookies" (rodapé / política) */
    Array.prototype.forEach.call(document.querySelectorAll('[data-abrir-consent]'), function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); abrir(); });
    });
  }

  window.PortalRastreio = { enviar: enviar, carregar: carregar, identificadores: identificadores };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciarFaixa);
  else iniciarFaixa();
})();
