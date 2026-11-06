# Altamira Brasil

Primeira versão institucional para importadoras e tradings. Identidade: azul-ardósia #303F4A, calcário #F0EDE5 e apoio #91A0A6, fonte Manrope. O foco em saúde/farma e o posicionamento anterior para investimentos foram retirados por instrução explícita do cliente.

## Conteúdo e referências

- Briefing: diagnóstico Altamira/HAYA, especialmente página 11, adaptado ao mercado de importadoras/tradings. HAYA não é apresentada como cliente, e propostas do estudo não são tratadas como implantação comprovada.
- Maravi (https://maravi.com.br/ e https://maravi.com.br/bluedeck/): abertura visual em movimento, navegação simples, produtos modulares, chamada direta para conversa. Observação em navegador em 6 de novembro de 2026. Sem copiar marca, textos, código ou mídia.
- Aura / Vectorline (https://www.aura.build/templates/vectorline-saas): referência de composição de produto, tipografia, demonstração em movimento e estruturas conectadas. Implementação própria; template não adquirido nem importado.

## Interações

- Navegação responsiva; quatro módulos de solução com exemplos ilustrativos; conferência documental interativa; perguntas frequentes.
- Mapeamento inicial executado somente no navegador, com resumo exportável. Nenhum dado enviado ou guardado em servidor.
- Contato comercial deliberadamente adiado pelo cliente; não há destinatário fictício, agendamento nem simulação de formulário enviado.
- Movimento com botão de pausa e respeito a prefers-reduced-motion.

## Operação

Site estático sem dependências de build. Servir `dist/` por HTTP. Para testar localmente, executar `python3 -m http.server 8080 --directory dist` e abrir `http://localhost:8080`.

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

A fotografia de porto foi criada por image_gen; o prompt consta em `DIRECAO-CRIACAO.txt`. O lettering é exibido a partir da imagem de identidade aprovada, em recorte visual por CSS, preservando seu desenho. Na próxima etapa da identidade, substituir por arquivo transparente/vetorial de produção quando aprovado.

## Pendências comerciais

Definir canal oficial de atendimento e informações institucionais verificadas. Confirmar o escopo comercial de cada módulo e o conteúdo final antes da indexação nos buscadores. A publicação pública para apresentação e revisão foi autorizada pelo cliente.
