# Design System — Portal da Iniciação Xamânica 2027

Base visual extraída do modelo aprovado (WhatsApp Image 2026-12-07). Todos os valores vivem em `css/tokens.css` como variáveis CSS; os componentes estão em `css/styles.css`. Para mudar a identidade, altere só os tokens.

## 1. Princípios

- **Fiel ao modelo:** floresta escura + pergaminho com bordas rasgadas + cobre/ouro. Nada de cores do briefing em PDF.
- **Rostos reais, intactos:** fotos aprovadas só passam por redimensionamento/compressão e máscaras de borda. Sem retoque, troca ou recorte de rostos.
- **Mobile primeiro:** primeira dobra com título, lema e CTA visíveis em 390×844.
- **Texto aprovado:** a copy do briefing não é reescrita; textos longos entram por "Ver mais"/diálogos.

## 2. Cor

| Grupo | Token | Hex | Uso |
|---|---|---|---|
| Pergaminho | `--pergaminho-50…400` | #FAEBD3 · #F6E1BE · #ECD3AB (base) · #D9B98A · #C39C69 | Seções claras, cartões de preço |
| Floresta | `--floresta-950…600` | #050E08 · #0A170E (base) · #102215 · #173020 · #24432C | Seções escuras |
| Brasa | `--brasa-900…600` | #3A1B0C · #5A2A10 · #7B3B12 · #904B15 | Seção de investimento (`--grad-brasa`) |
| Tinta / Vinho | `--tinta-900`, `--vinho-800/700` | #271A0E · #4B1E12 · #5D2410 | Texto e títulos sobre pergaminho |
| Marfim / Ouro | `--marfim`, `--creme`, `--ouro-200…600` | #FAF3E3 · #F1E3C6 · #F6E2B8 … #C9954A | Texto sobre escuro, itálicos, filetes |
| Cobre | `--cobre-300…900` | #E8A25B · #D9843A · #AE561A · #7E3B0E · #6B3112 | Botões e ícones |
| WhatsApp | `--whatsapp` | #7BD389 | Ícone do botão de WhatsApp |

Degradês: `--grad-ouro` (títulos), `--grad-botao` / `--grad-botao-hover` (botão primário), `--grad-brasa` (investimento).

**Contraste:** corpo marfim sobre floresta e tinta sobre pergaminho passam AA. O botão primário (#FFF6E8 sobre #B65D1C→#7E3B0E) tem ≥ 4,5:1 em todo o degradê.

## 3. Tipografia (auto-hospedada, woff2, `font-display: swap`)

- **Títulos:** Cormorant Garamond 500/600/700 + itálicos — `--fonte-titulo`
- **Corpo e botões:** Source Sans 3 400/600/700 + 400 itálico — `--fonte-corpo`
- Números em `lining-nums` (preços não podem ter algarismos "antigos").

| Token | Valor | Uso |
|---|---|---|
| `--t-hero` | clamp(2.5rem, 1.3rem + 4.2vw, 4.4rem) | Título do hero |
| `--t-h2` | clamp(1.9rem, 1.3rem + 2.4vw, 3rem) | Título de seção |
| `--t-h3` | clamp(1.35rem, 1.1rem + .9vw, 1.7rem) | Título de cartão |
| `--t-sub` | clamp(1.15rem, 1rem + .6vw, 1.5rem) | Subtítulos serifados |
| `--t-corpo` | clamp(1rem, .96rem + .2vw, 1.125rem) | Parágrafo |
| `--t-pequeno` / `--t-micro` | .9375rem / .8125rem | Notas |

Títulos em caixa alta, `line-height 1.08`; corpo `1.62`. Botões em caixa alta (segue o modelo).

## 4. Espaçamento, forma, sombra, layout

- Escala de 4: `--sp-1…9` (4, 8, 12, 16, 24, 32, 48, 64, 96). Seções: `--secao-y`.
- Raios: botão 10 · cartão 16 · grande 22.
- Sombras: `--sombra-cartao`, `--sombra-botao`, `--sombra-suave`.
- Container 1240px, gutter `clamp(20px, 5vw, 48px)`. Botão: altura mínima 52px (≥ 48px no celular).
- Breakpoints: 1099 · 899 (painel de Conhecimentos vira acordeão abaixo de 900) · 767.

## 5. Componentes

| Componente | Classe | Notas |
|---|---|---|
| Seção escura / clara / brasa | `.secao--escura`, `--clara`, `--brasa` | Clara tem bordas rasgadas em SVG; escura usa textura de floresta |
| Título | `.titulo` + `--vinho` / `--marfim` / `--ouro` / `--filetes` | Gradiente dourado em `.ouro` |
| Ornamento | `.ornamento` | Filete + itálico dourado |
| Botão primário | `.btn.btn--primario` | Cobre em degradê, texto marfim |
| Botão WhatsApp | `.btn.btn--whatsapp` | Fundo escuro, ícone verde |
| Botão contorno | `.btn.btn--contorno` | Borda vinho, para fundo claro |
| Botão sutil | `.btn.btn--sutil` | Link sublinhado dourado |
| Estado sem link | `.is-pendente` | `aria-disabled`, aviso em toast; some se `ocultarBotoesSemLink: true` |
| Território (Conhecimentos) | `.territorio` + `#territorios-painel` | Desktop: painel único; mobile: acordeão |
| Cartão de portal | `.portal-card` | 3:4,6 com foto; abre `<dialog>` com texto completo |
| Mídia | `.midia`, `.midia--vertical` | Capa de vídeo com play; iframe `youtube-nocookie` só após o clique |
| Cartão de informação | `.cartao-info` | Foto/ícone + texto (seção Lugar) |
| Cartão de preço | `.preco` | Pergaminho; 3 botões independentes |
| FAQ | `.faq__item`, `.faq__pergunta` | Todo fechado, um aberto por vez, setas/Home/End |
| Barra fixa | `.barra-fixa` | Só no mobile, aparece após o hero, leva a `#investimento` |

## 6. Imagens

- Formato WebP; hero em duas versões (`hero-desktop.webp`, `hero-mobile.webp`); `og-iniciacao.jpg` 1200×631.
- Usar somente as fotos aprovadas pelo cliente (lista em `assets/img/`). Não gerar nem substituir rostos.
- Máscaras e degradês (conduz, hero) ficam em CSS; a foto original não é alterada.
- Capas de vídeo vêm das miniaturas do YouTube e têm fallback com gradiente + ícone de play.

## 7. Acessibilidade

Skip-link, `lang="pt-BR"`, foco visível (`--foco`, `--foco-claro`), diálogos nativos com retorno de foco, acordeão com `aria-expanded`/`aria-controls`, botões ≥ 48px, `prefers-reduced-motion` respeitado, imagens decorativas com `alt=""`.

## 8. Eventos de rastreamento (a ativar por último)

`cta_investimento` (7 CTAs de rolagem), `click_whatsapp_hero`, `click_pix_avista`, `click_pix_parcelado_whatsapp`, `click_cartao`, `video_play`, `faq_abrir` → `dataLayer`, com UTMs guardadas em `sessionStorage`.
