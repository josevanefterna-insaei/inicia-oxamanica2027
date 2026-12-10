# Como editar a página (guia para a equipe)

A página é feita de arquivos simples (HTML, CSS e JavaScript), sem programa de montagem. Tudo o que muda com frequência está em poucos lugares.

## Onde está cada coisa

| O que mudar | Arquivo | Observação |
|---|---|---|
| **Textos** da página | `index.html` | Procure o trecho pelo texto atual (Ctrl+F). Altere só o que está entre `>` e `<`. |
| **Links dos 3 botões de inscrição** e do WhatsApp | `js/config.js` | Bloco `links` e `whatsappNumero`. O Pix parcelado aguarda o endereço da página do termo de compromisso; até lá abre o WhatsApp. |
| **Mensagem pronta do WhatsApp** | `js/config.js` | `mensagemGeral`. |
| **IDs de rastreamento** (Pixel, GA4, GTM) | `js/config.js` | Bloco `rastreamento`. |
| **Cores, fontes, espaçamentos** | `css/tokens.css` | Mudar aqui muda a página toda. |
| **Fotos** | `assets/img/` | Troque o arquivo mantendo o mesmo nome. Use `.webp`, até ~200 KB. |
| **Política de privacidade** | `politica-de-privacidade.html` | Atualize a data no topo ao editar. |

## Regras de ouro

1. **Não mexa em links nem condições comerciais sem avisar** quem cuida da inscrição: os três botões (Pix à vista, Pix parcelado, Cartão) precisam continuar com endereços independentes.
2. **Botão clicado não é venda.** O rastreamento da página registra *clique/intenção*. A venda só deve ser contada quando o pagamento for confirmado (no sistema de pagamento).
3. Use **somente** os links de pagamento oficiais da estrutura vigente (Mercado Pago para Pix à vista e cartão; página do termo de compromisso para o Pix parcelado). Nunca reutilize links antigos.
4. Depois de editar, sempre confira a página no **celular**.

## Passo a passo para editar um texto (sem instalar nada)

1. Entre no repositório no GitHub (`josevanefterna-insaei/inicia-oxamanica2027`) com sua conta (precisa ter sido convidada como colaboradora).
2. Abra o arquivo (por exemplo `index.html`) e clique no ícone de **lápis (Edit)**.
3. Altere o texto. Mexa só no texto; não apague símbolos como `<` `>` `"`.
4. Em vez de salvar direto na versão principal, escolha **“Create a new branch for this commit and start a pull request”** e dê um nome (ex.: `ajuste-texto-faq`). Clique em **Propose changes** e depois em **Create pull request**.
5. O Netlify gera uma **pré-visualização** (Deploy Preview) com o endereço no próprio pull request. Confira ali.
6. Estando tudo certo, **Merge pull request**. Isso publica a página.

## Como não gastar créditos do Netlify

O Netlify (plano com créditos) cobra **cada publicação em produção**; segundo a página de preços, no plano gratuito são 300 créditos por mês e cada deploy de produção custa 15. Pré-visualizações (deploy previews) e deploys de branches **não consomem**. Portanto:

- Faça as edições em **branch + pull request** (passos acima) e junte (**merge**) **só quando tudo estiver pronto**.
- **Agrupe** vários ajustes no mesmo pull request: é uma publicação só.
- Evite salvar direto na `main` a cada pequena correção, porque cada salvamento ali publica de novo.
- Para pausar tudo, o Netlify tem **Project configuration → Build & deploy → Continuous deployment → Stop builds**.

## Usar o Claude para editar (e quem paga)

O consumo do Claude é cobrado da **conta que estiver usando**. Se Ayala abrir o Claude com **a conta dela** e pedir alterações no repositório, o uso sai do plano dela; o do dono do projeto não é afetado. Quem só edita pelo editor do GitHub (passos acima) não gasta nada de Claude.

## Verificações antes de publicar

- Abra a página pela pré-visualização, no celular e no computador.
- Clique nos 3 botões de inscrição e no WhatsApp: cada um deve abrir o endereço certo.
- Confira se o aviso de cookies aparece e se, ao recusar, nada de rastreamento é carregado.
