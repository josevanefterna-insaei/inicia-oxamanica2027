/* Portal da Iniciação Xamânica 2027 — comportamento da página (sem dependências) */
(function () {
  'use strict';
  var CFG = window.PORTAL_CONFIG || { links: {}, rastreamento: {} };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduzir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Parâmetros de campanha (UTMs + identificadores de clique) ----------
   * Guardados na sessão para sobreviverem à rolagem/recarga e repassados aos
   * 3 botões de inscrição (nunca ao WhatsApp). Nada pessoal é coletado aqui. */
  var CHAVES_UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var CHAVES_REPASSE = CHAVES_UTM.concat(['fbclid', 'gclid']);
  var utm = {}, repasse = {};
  try {
    var qs = new URLSearchParams(location.search);
    CHAVES_REPASSE.forEach(function (k) {
      var v = qs.get(k), guardado = null;
      try { guardado = sessionStorage.getItem(k); } catch (e) {}
      if (v) { v = v.slice(0, 200); try { sessionStorage.setItem(k, v); } catch (e) {} }
      else if (guardado) v = guardado;
      if (v) { repasse[k] = v; if (CHAVES_UTM.indexOf(k) > -1) utm[k] = v.slice(0, 120); }
    });
  } catch (e) {}

  /* Acrescenta os parâmetros de campanha à URL de destino, sem sobrescrever os que já existem
     (ex.: ?modalidade=pix-a-vista é preservado). */
  function comParametros(url) {
    try {
      var u = new URL(url);
      Object.keys(repasse).forEach(function (k) { if (!u.searchParams.has(k)) u.searchParams.set(k, repasse[k]); });
      /* fbp/fbc/eid: só existem depois do aceite de cookies (ver rastreamento.js) */
      var ids = (window.PortalRastreio && window.PortalRastreio.identificadores) ? window.PortalRastreio.identificadores() : {};
      Object.keys(ids).forEach(function (k) { if (!u.searchParams.has(k)) u.searchParams.set(k, ids[k]); });
      return u.toString();
    } catch (e) { return url; }
  }

  window.dataLayer = window.dataLayer || [];
  function evento(nome, extra) {
    var d = { event: nome };
    Object.keys(utm).forEach(function (k) { d[k] = utm[k]; });
    if (extra) Object.keys(extra).forEach(function (k) { d[k] = extra[k]; });
    if (window.PortalRastreio) window.PortalRastreio.enviar(nome, d); // só envia se houver consentimento
    window.dataLayer.push(d);
  }

  /* ---------- Aviso discreto ---------- */
  var aviso = $('#aviso'), avisoT;
  function mostrarAviso(msg) {
    if (!aviso) return;
    aviso.textContent = msg; aviso.hidden = false;
    clearTimeout(avisoT); avisoT = setTimeout(function () { aviso.hidden = true; }, 3800);
  }

  /* ---------- Botões externos (3 de preço + WhatsApp do hero) ---------- */
  function wa(msg) {
    if (!CFG.whatsappNumero) return '';
    return 'https://wa.me/' + CFG.whatsappNumero.replace(/\D/g, '') + '?text=' + encodeURIComponent(msg);
  }
  var destinos = {
    pixAvista: CFG.links && CFG.links.pixAvista,
    // Pix parcelado: página do termo de compromisso; enquanto não houver, abre o WhatsApp (ver config.js)
    pixParcelado: (CFG.links && CFG.links.pixParcelado) || wa(CFG.mensagemPixParcelado || ''),
    cartao: CFG.links && CFG.links.cartao,
    whatsappPixParcelado: wa(CFG.mensagemPixParcelado || ''),
    whatsappGeral: wa(CFG.mensagemGeral || '')
  };
  $$('[data-link]').forEach(function (el) {
    var url = destinos[el.getAttribute('data-link')];
    var nomeEvento = el.getAttribute('data-evento');
    if (url) {
      var nomeLink = el.getAttribute('data-link');
      var repassar = (CFG.repassarParametros || []).indexOf(nomeLink) > -1 && url.indexOf('https://wa.me/') !== 0; // só aos links listados em config.js
      el.href = repassar ? comParametros(url) : url; el.target = '_blank'; el.rel = 'noopener noreferrer';
      el.addEventListener('click', function () {
        if (repassar) el.href = comParametros(url); // reforço: garante os parâmetros no momento do clique
        evento(nomeEvento);
      });
    } else if (CFG.ocultarBotoesSemLink) {
      el.hidden = true;
    } else {
      el.classList.add('is-pendente'); el.setAttribute('aria-disabled', 'true');
      el.addEventListener('click', function (e) { e.preventDefault(); mostrarAviso('Prévia: este link ainda será configurado.'); });
    }
  });

  /* ---------- Oferta vista (seção de investimento entrou na tela) ---------- */
  (function () {
    var alvo = $('#investimento');
    if (!alvo || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); evento('oferta_visualizada'); }
    }, { threshold: 0.15 });
    io.observe(alvo);
  })();

  /* ---------- CTAs de rolagem → #investimento ---------- */
  $$('[data-cta]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var alvo = $('#investimento'); if (!alvo) return;
      e.preventDefault();
      evento('cta_investimento', { cta_posicao: a.getAttribute('data-cta') });
      alvo.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'start' });
      var h = $('#invest-titulo');
      setTimeout(function () { if (h) h.focus({ preventScroll: true }); }, reduzir ? 0 : 600);
      if (history.replaceState) history.replaceState(null, '', '#investimento');
    });
  });

  /* ---------- Conhecimentos: painel único (desktop) ou acordeão (mobile) ---------- */
  var mqDesktop = window.matchMedia('(min-width: 900px)');
  var painel = $('#territorios-painel');
  function fecharTodosTerritorios() {
    $$('.territorio__toggle').forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
      var t = document.getElementById(b.getAttribute('aria-controls')); if (t) t.hidden = true;
    });
    if (painel) { painel.hidden = true; painel.innerHTML = ''; }
  }
  $$('.territorio__toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var abrir = btn.getAttribute('aria-expanded') !== 'true';
      var item = btn.closest('.territorio');
      var texto = document.getElementById(btn.getAttribute('aria-controls'));
      if (mqDesktop.matches) {
        fecharTodosTerritorios();
        if (abrir && painel) {
          btn.setAttribute('aria-expanded', 'true');
          var h = document.createElement('h3'); h.textContent = $('.territorio__titulo', item).textContent;
          var p = document.createElement('p'); p.textContent = texto.textContent.trim();
          painel.innerHTML = ''; painel.appendChild(h); painel.appendChild(p); painel.hidden = false;
        }
      } else {
        btn.setAttribute('aria-expanded', String(abrir)); texto.hidden = !abrir;
      }
    });
  });
  (mqDesktop.addEventListener ? mqDesktop.addEventListener('change', fecharTodosTerritorios) : mqDesktop.addListener(fecharTodosTerritorios));

  /* ---------- Portais: janelas de leitura ---------- */
  $$('[data-abrir]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = document.getElementById(b.getAttribute('data-abrir'));
      if (d && d.showModal) { d.showModal(); d.dataset.origem = ''; d.__origem = b; }
    });
  });
  $$('dialog.dialogo').forEach(function (d) {
    $$('[data-fechar]', d).forEach(function (x) { x.addEventListener('click', function () { d.close(); }); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { if (d.__origem) d.__origem.focus(); });
  });

  /* ---------- Quem conduz: continuar lendo ---------- */
  var tg = $('#conduz-toggle'), extra = $('#conduz-extra');
  if (tg && extra) {
    tg.addEventListener('click', function () {
      var abrir = tg.getAttribute('aria-expanded') !== 'true';
      tg.setAttribute('aria-expanded', String(abrir)); extra.hidden = !abrir;
      $('span', tg).textContent = abrir ? 'Mostrar menos' : 'Continuar lendo';
    });
  }

  /* ---------- Vídeos: capa → player só ao clique ---------- */
  $$('.video').forEach(function (a) {
    var capa = $('.video__capa', a);
    if (capa) capa.addEventListener('error', function () { capa.remove(); });
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var id = a.getAttribute('data-video');
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1&modestbranding=1';
      f.title = a.getAttribute('data-titulo') || 'Vídeo';
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      f.allowFullscreen = true; f.setAttribute('loading', 'lazy'); f.referrerPolicy = 'strict-origin-when-cross-origin';
      a.innerHTML = ''; a.appendChild(f); a.removeAttribute('href');
      evento('video_play', { video_id: id });
    });
  });

  /* ---------- FAQ: acordeão acessível, um por vez ---------- */
  var perguntas = $$('.faq__pergunta');
  function fecharFaq(b) {
    b.setAttribute('aria-expanded', 'false');
    var r = document.getElementById(b.getAttribute('aria-controls')); if (r) r.hidden = true;
  }
  perguntas.forEach(function (b) {
    fecharFaq(b);
    b.addEventListener('click', function () {
      var abrir = b.getAttribute('aria-expanded') !== 'true';
      perguntas.forEach(fecharFaq);
      if (abrir) {
        b.setAttribute('aria-expanded', 'true');
        document.getElementById(b.getAttribute('aria-controls')).hidden = false;
        evento('faq_abrir', { pergunta: b.textContent.trim().slice(0, 80) });
      }
    });
    b.addEventListener('keydown', function (e) {
      var i = perguntas.indexOf(b), n = null;
      if (e.key === 'ArrowDown') n = perguntas[(i + 1) % perguntas.length];
      else if (e.key === 'ArrowUp') n = perguntas[(i - 1 + perguntas.length) % perguntas.length];
      else if (e.key === 'Home') n = perguntas[0];
      else if (e.key === 'End') n = perguntas[perguntas.length - 1];
      if (n) { e.preventDefault(); n.focus(); }
    });
  });

  /* ---------- Barra fixa "Ver inscrição" (celular, só entre o hero e o investimento) ---------- */
  var barra = $('#barra-fixa'), hero = $('.hero'), inv = $('#investimento');
  if (barra && hero && inv) {
    barra.hidden = false;
    var ticking = false;
    function atualizar() {
      ticking = false;
      var passouHero = window.scrollY > hero.offsetHeight * 0.75;
      var chegouInv = inv.getBoundingClientRect().top < window.innerHeight * 0.9;
      barra.classList.toggle('is-visivel', passouHero && !chegouInv);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(atualizar); } }, { passive: true });
    atualizar();
  }
})();
