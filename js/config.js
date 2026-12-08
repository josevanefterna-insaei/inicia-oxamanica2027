/* ==========================================================================
   CONFIGURAÇÃO DA PÁGINA — preencher ao final, junto com o rastreamento.
   Nenhuma URL é inventada: enquanto estiver vazio, o botão fica "pendente".
   ========================================================================== */
window.PORTAL_CONFIG = {
  links: {
    pixAvista: '',   // checkout do Pix à vista (R$ 3.325,00)
    cartao: ''       // checkout Mercado Pago (cartão, com juros ao comprador)
  },

  // WhatsApp Business oficial das Terras de Anahí, só dígitos com DDI: ex. '5531900000000'
  whatsappNumero: '',
  mensagemPixParcelado: 'Olá! Quero informações para fazer minha inscrição na Iniciação Xamânica 2027 pelo Pix parcelado, com contrato.',
  mensagemGeral: 'Olá! Quero informações sobre a Iniciação Xamânica 2027.',

  // Prévia: false = botões sem link aparecem (desativados, com aviso ao clicar).
  // Publicação: true = botões sem link ficam OCULTOS (regra do briefing: não publicar botão que não funciona).
  ocultarBotoesSemLink: false,

  // Rastreamento (preencher na etapa final). Os eventos já são enviados ao dataLayer.
  rastreamento: { gtmId: '', ga4Id: '', metaPixelId: '' }
};
