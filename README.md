# Altamira Brasil

Primeira versão institucional para importadoras e tradings. Identidade: azul-ardósia #303F4A, calcário #F0EDE5 e apoio #91A0A6, fonte Manrope. O foco em saúde/farma e o posicionamento anterior para investimentos foram retirados por instrução explícita do cliente.

## Conteúdo e referências

- Briefing: diagnóstico Altamira/HAYA, especialmente página 11, adaptado ao mercado de importadoras/tradings. HAYA não é apresentada como cliente, e propostas do estudo não são tratadas como implantação comprovada.
- Maravi (https://maravi.com.br/ e https://maravi.com.br/bluedeck/): abertura visual em movimento, navegação simples, produtos modulares, chamada direta para conversa. Observação em navegador em 6 de novembro de 2026. Sem copiar marca, textos, código ou mídia.
- Aura / Vectorline (https://www.aura.build/templates/vectorline-saas): referência de composição de produto, tipografia, demonstração em movimento e estruturas conectadas. Implementação própria; template não adquirido nem importado.

## Interações

- Quatro páginas: Início (`index.html`), Produtos (`produtos.html`), Quem somos (`quem-somos.html`) e Time (`time.html`). Cabeçalho, rodapé e aviso de privacidade são repetidos em cada arquivo.
- Conversão principal: marcar uma conversa em agenda online. Definir o link na constante `BOOKING_URL` de `dist/app.js`; ela atualiza todos os links `.booking-link`. Enquanto estiver vazia, os botões levam à seção `#agendar`.
- Simulação de custo no Início, executada somente no navegador. Nenhum dado enviado ou guardado em servidor.
- Movimento com botão de pausa e respeito a prefers-reduced-motion.

## Operação

Site estático sem dependências de build. Servir `dist/` por HTTP. Os links usam caminhos sem `.html` (`/produtos`), resolvidos por `cleanUrls` em `vercel.json`. Para testar localmente, executar `npx vercel dev` ou outro servidor que resolva esses caminhos; `python3 -m http.server` abre o Início, mas não os links entre páginas.

Hospedagem principal: Vercel, com a pasta pública `dist/` definida em `vercel.json`. O repositório GitHub é privado e a branch `main` está conectada à publicação automática na Vercel.

- Repositório: https://github.com/GeoDataScy/altamira-brasil
- Projeto Vercel: https://vercel.com/geodatascys-projects/altamira-brasil
- Endereço público da Vercel: https://altamira-brasil.vercel.app
- Domínio principal: https://altamirabrasil.com
- `www.altamirabrasil.com` redireciona para o domínio principal (308).

O domínio continua registrado e com DNS na GoDaddy. Os apontamentos do site usam os valores recomendados para este projeto pela Vercel: `A @ 216.150.1.1`, `A @ 216.150.16.1` e `CNAME www a1d1db2427939db2.vercel-dns-016.com`. As demais entradas DNS foram preservadas. A situação da propagação deve ser verificada no painel da Vercel.

O manifesto `.openai/hosting.json` preserva a identidade da primeira prévia no Sites. Ele não contém credenciais e não é enviado à hospedagem da Vercel. Credenciais, arquivos de ambiente e a vinculação local `.vercel/` ficam fora do Git.

Esta primeira versão permanece com `noindex,nofollow` durante a revisão comercial. Remover essa diretiva quando o conteúdo e o canal comercial estiverem aprovados para indexação nos buscadores.

## Ativos

Os logos em `dist/assets/brand/` têm fundo transparente e foram traçados a partir da imagem de identidade aprovada. Servem para o site; para impressão ou sinalização em grande formato, redesenhar em vetor de produção. O diagrama da abertura é SVG próprio, baseado nas linhas e nos nós da identidade. As fotos do time entram em `dist/assets/time/`.

## Pendências comerciais

Configurar a agenda online e definir informações institucionais verificadas. Confirmar o escopo comercial de cada módulo e o conteúdo final antes da indexação nos buscadores. A publicação pública para apresentação e revisão foi autorizada pelo cliente.
