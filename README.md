# Portal da Iniciação Xamânica 2027 — Página de vendas

Cliente: Ayala das Terras de Anahí · Evento: 26 a 28 de março de 2027, Portal das Águas, Serra do Cipó (Santana do Riacho, MG).

Site estático (HTML + CSS + JS puro), sem build. Abra `index.html` por um servidor local (ex.: `python3 -m http.server`) ou publique a pasta como está.

## Estrutura

```
index.html          página completa (10 seções)
css/tokens.css      design tokens
css/styles.css      componentes e seções
js/config.js        LINKS, WhatsApp e rastreamento (único arquivo a editar)
js/main.js          comportamento
assets/             img, svg, fonts
DESIGN-SYSTEM.md    documentação do design system
```

## O que falta preencher (última etapa)

Edite **somente** `js/config.js`:

| Campo | O que colocar |
|---|---|
| `links.pixAvista` | URL do checkout do Pix à vista |
| `links.cartao` | URL do checkout (Mercado Pago) do cartão |
| `whatsappNumero` | Número oficial, só dígitos com DDI (ex.: `5531999999999`) |
| `mensagemPixParcelado` / `mensagemGeral` | Mensagens pré-preenchidas (já escritas) |
| `rastreamento.gtmId` / `ga4Id` / `metaPixelId` | IDs de GTM, GA4 e Meta Pixel |
| `ocultarBotoesSemLink` | **Mude para `true` antes de publicar**, assim nenhum botão sem link aparece |

Enquanto um link estiver vazio, o botão fica marcado como pendente e mostra um aviso ao clicar (útil só na prévia).

Também ao publicar: ajustar `canonical`, `og:url` e `og:image` em `index.html` para a URL absoluta final.

## Publicação

1. Subir esta pasta no GitHub (repositório a definir).
2. **Só depois da aprovação**, publicar no Netlify (pasta raiz, sem comando de build).

## Pendências de confirmação com a Ayala

- Pix parcelado: 5 × R$ 700 para inscrições a partir de 11/12/2026 — confirmar se todas as parcelas cabem antes de 26/03/2027.
- Autorização de uso de imagem dos participantes (fotos 03, 07, 08, 10 e 12).
- A foto "luz de velas" é real/atual?
- Nome e endereço oficiais do local (Portal das Águas / Instituto das Águas).
- Política de cancelamento / Termo de Matrícula.
- Texto de segurança da imersão nas águas (não existe texto aprovado; nada foi inventado).
- Grafia confirmada pelo cliente: "Mulher Búfalo Branco" (aplicada). "Mestre Pena Branca" é outra figura e permanece como está.


## Rastreamento, privacidade e segurança (dez/2026)

- `js/rastreamento.js`: Meta Pixel + GA4 carregados **somente após o aceite** do aviso de cookies (LGPD). IDs em `js/config.js`.
- Eventos Meta (todos padrão; a Meta bloqueou o personalizado `CliqueInscricao`): `PageView`, `ViewContent` (oferta vista), `InitiateCheckout` (clique no botão de inscrição, com a modalidade em `content_category`), `Contact` (WhatsApp). GA4: `page_view`, `view_item`, `click_inscricao`, `click_whatsapp`, `cta_investimento`, `video_play`, `faq_abrir`. **Nenhuma venda (Purchase) é enviada por esta página**; ela deve vir da confirmação do pagamento, via API de Conversões.
- Pagamento (10/12/2026): Pix à vista e cartão → links do Mercado Pago; Pix parcelado → página do Termo de Compromisso (muse.ai), de onde a pessoa segue para o pagamento. Os parâmetros de campanha (`utm_*`, `fbclid`, `gclid` e, após o aceite, `fbp`, `fbc`, `eid`) só são repassados aos links listados em `repassarParametros` (`config.js`), nunca ao Mercado Pago nem ao WhatsApp.
- Cabeçalhos de segurança e CSP em `netlify.toml`; arquivos internos (`*.md`, `netlify.toml`) respondem 404 no site.
- Guias: `COMO-EDITAR.md` (edição da equipe) e `DOMINIO.md` (subdomínio próprio).
