# Domínio próprio: usar um subdomínio de `xamaayala.com.br`

> **Opcional e apenas como referência.** O domínio é da Ayala; quem administra a página não tem acesso a ele. Nada deste guia foi aplicado nem será aplicado sem a decisão e a participação dela. A página funciona normalmente no endereço `.netlify.app`.

**Recomendação:** usar um **subdomínio** (ex.: `iniciacao.xamaayala.com.br`) em vez do domínio principal. Assim o site atual de `xamaayala.com.br` continua intacto; só se acrescenta um apontamento. Não é preciso refazer a página nem migrar de hospedagem: continua no Netlify, com certificado de segurança (HTTPS) automático.

Sugestão de nomes: `iniciacao.xamaayala.com.br` (página de vendas) e `inscricao.xamaayala.com.br` (página de inscrição/pagamento). Manter as duas no mesmo domínio-raiz dá mais confiança a quem compra e facilita a medição de ponta a ponta.

## Passo a passo

1. **No Netlify** (site da página de vendas): *Domain management → Add a domain* (ou *Add domain alias*) → digite `iniciacao.xamaayala.com.br` → confirme.
2. **No painel de DNS de quem gerencia `xamaayala.com.br`** (Registro.br, Hostinger, GoDaddy, Cloudflare etc.), crie um registro:
   - **Tipo:** `CNAME`
   - **Nome/Host:** `iniciacao`
   - **Valor/Destino:** `iniciacaoxamanica2027.netlify.app`
   - (se houver proxy, como o da Cloudflare, deixe **desligado** — “somente DNS” — até o certificado ser emitido)
3. Volte ao Netlify → *Domain management → HTTPS* e clique em **Verify DNS configuration** / **Provision certificate**. O certificado (Let's Encrypt) é emitido automaticamente, em geral em minutos; a propagação do DNS pode levar até algumas horas.
4. Defina o novo endereço como **domínio primário** (Netlify redireciona o `.netlify.app` para ele).
5. **Depois que o domínio estiver funcionando**, atualize no projeto o endereço oficial:
   - `index.html`: `<link rel="canonical">`, `og:url`, `og:image` e `twitter:image`;
   - `sitemap.xml` e `robots.txt`;
   - `politica-de-privacidade.html` (canonical).
   Peça essa troca antes de divulgar o novo endereço (ela é rápida; faça junto de um pull request).
6. **Meta (Facebook/Instagram):** em *Business Manager → Segurança da marca → Domínios*, verifique `xamaayala.com.br`. Uma verificação do domínio-raiz vale para os subdomínios e melhora a medição de eventos.
7. **Google Analytics 4:** em *Admin → Fluxo de dados*, acrescente o novo domínio à lista de URLs, se solicitado.

## O que precisamos de quem cuida do domínio

- Onde `xamaayala.com.br` está registrado e quem tem acesso ao painel de DNS.
- Se o domínio já está apontado para algum site (ele não será afetado por um subdomínio).

## Observações

- Esta etapa **não exige migração**. A página segue no Netlify e na mesma conta.
- Não troque o endereço oficial nas campanhas e anúncios antes de o HTTPS estar ativo no subdomínio.
- Se o endereço de inscrição também mudar de domínio, atualize os 3 links em `js/config.js` e avise quem cuida do pagamento (os anúncios e o Pixel devem apontar para o mesmo domínio verificado).
