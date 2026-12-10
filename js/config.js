/* ==========================================================================
   CONFIGURAÇÃO DA PÁGINA — preencher ao final, junto com o rastreamento.
   Nenhuma URL é inventada: enquanto estiver vazio, o botão fica "pendente".
   ========================================================================== */
window.PORTAL_CONFIG = {
  // Links definitivos informados pela Ayala em 10/12/2026 (estrutura de pagamento fechada).
  // Não usar a página de inscrição antiga nem links de pagamento antigos.
  links: {
    pixAvista: 'https://mpago.la/1Aike6B',   // Pix à vista — Mercado Pago
    cartao: 'https://mpago.li/2uoRdzh',      // Cartão de crédito — Mercado Pago
    // Pix parcelado: página do Termo de Compromisso (a pessoa lê e aceita o termo; de lá segue para o pagamento).
    pixParcelado: 'https://muse.ai/s/iniciacao-xamanica-2027-termo-6de5f397-hxt7lsxfxvrx0yxt/h5xIkUZcf2b5zz2OKdMpjsmkvRSDhzl-_TKz0pVm2fQ'
  },
  // Links que recebem utm_*, fbclid, gclid (e, após o aceite de cookies, fbp/fbc/eid).
  // Vazio de propósito: Mercado Pago e a página do termo (muse.ai) não usam esses dados.
  repassarParametros: [],


  // WhatsApp Business oficial das Terras de Anahí, só dígitos com DDI: ex. '5531900000000'
  whatsappNumero: '553171252848',
  mensagemPixParcelado: 'Olá! Quero informações para fazer minha inscrição na Iniciação Xamânica 2027 pelo Pix parcelado, com contrato.',
  mensagemGeral: 'Olá! Quero informações sobre a Iniciação Xamânica 2027.',

  // Prévia: false = botões sem link aparecem (desativados, com aviso ao clicar).
  // Publicação: true = botões sem link ficam OCULTOS (regra do briefing: não publicar botão que não funciona).
  ocultarBotoesSemLink: false,

  // Rastreamento (preencher na etapa final). Os eventos já são enviados ao dataLayer.
  rastreamento: {
    metaPixelId: '1307210627782435',
    ga4Id: 'G-ERR1Z7V8Y6',
    gtmId: ''            // opcional: só preencher se existir um contêiner GTM-XXXXXXX
  },
  // URL da política de privacidade e e-mail/contato de privacidade
  politicaPrivacidade: 'politica-de-privacidade.html'
};
