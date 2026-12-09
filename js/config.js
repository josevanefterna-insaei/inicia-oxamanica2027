/* ==========================================================================
   CONFIGURAÇÃO DA PÁGINA — preencher ao final, junto com o rastreamento.
   Nenhuma URL é inventada: enquanto estiver vazio, o botão fica "pendente".
   ========================================================================== */
window.PORTAL_CONFIG = {
  links: {
    pixAvista: 'https://6b1885d1b33e6f4c49387a48--iniciacao-xamanica-2027-inscricao.netlify.app/?modalidade=pix-a-vista',        // inscrição Pix à vista (R$ 3.325,00)
    pixParcelado: 'https://6b1885d1b33e6f4c49387a48--iniciacao-xamanica-2027-inscricao.netlify.app/?modalidade=pix-parcelado',  // inscrição Pix parcelado
    cartao: 'https://6b1885d1b33e6f4c49387a48--iniciacao-xamanica-2027-inscricao.netlify.app/?modalidade=cartao'                // inscrição cartão
  },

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
    ga4Id: 'G-ZFESMZ4C6H',
    gtmId: ''            // opcional: só preencher se existir um contêiner GTM-XXXXXXX
  },
  // URL da política de privacidade e e-mail/contato de privacidade
  politicaPrivacidade: 'politica-de-privacidade.html'
};
