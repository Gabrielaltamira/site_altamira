# Altamira Brasil: crítica independente à proposta do Diretor

Autor: UX/UI sênior (revisão independente). Data: 16 nov. 2026.
Base: leitura de `dist/` (4 páginas, `styles.css`, `app.js`, imagens e `CREDITS.txt`) antes da proposta `01-diretor-proposta.md`. Contrastes recalculados por mim (fórmula WCAG 2.x de luminância relativa). Tamanhos de fonte conferidos nos arquivos publicados do Fontsource via jsDelivr.

Legenda: **CONCORDO** · **CONCORDO COM AJUSTE** (ajuste exato) · **DISCORDO** (alternativa exata).

---

## 0. Veredito geral

A proposta é boa no diagnóstico e no sistema de regras: remove o preto, tira o branco puro, cria um único acento, cuida de acessibilidade e de `prefers-reduced-motion`. Os números de contraste do Diretor **estão corretos** (conferi todos os 21 pares da tabela; batem na segunda casa decimal).

O problema é que ela troca o matiz sem trocar a estrutura. A home continua com **5 de 10 blocos escuros** (hero, faixa de rotinas, simulação, CTA, rodapé), a mesma proporção que o próprio Diretor critica no site atual (5 de 11). E as fotos continuam monocromáticas (agora em petróleo). O risco concreto é o dono olhar o resultado e dizer: "continua escuro, só ficou verde-azulado". Além disso, o pacote de movimento tem itens demais para o público e algumas regras se contradizem entre si.

---

## 1. Avaliação ponto a ponto

### 1.1 Diagnóstico (seção 2)

**CONCORDO**, com uma correção de raciocínio.
- Preto demais, petróleo sem superfície, retícula suja, branco puro nos mockups, TTF pesado: tudo confere no código (`--black` em `.hero`, `.routine-strip`, `.section-dark`, `.cta-section`, `.page-hero`, `.portrait`, `.site-footer`; `.mock-row{background:#fff}`; 4 TTF de ~96 KB).
- **Correção:** o argumento "ardósia sobre preto = 1,75:1, por isso o petróleo some" usa a métrica errada. Razão de contraste mede diferença de luminância, não de "vida". O que dá vida é croma (saturação). Prova: o par novo proposto, hero `#0F2830` encostado na faixa `#1F4D5A`, tem **1,66:1**, contraste *menor* que o 1,75 que ele condena. Vai funcionar porque o matiz é mais saturado, não pelo contraste. Isso importa para a próxima seção: se o que resolve é croma, não precisamos de tanta área escura.
- Item 9 (dimensões de imagem): `width`/`height` errados não causam CLS aqui, porque `.media` tem `aspect-ratio` no CSS e a `img` é 100%×100%. É higiene, não prioridade. O problema real é outro: `trust.jpg` (paisagem 1800×1200) recortada em 4:5 perde a composição, e `hero-city.jpg` pesa **427 KB para aparecer a 28% de opacidade atrás de uma máscara**.

### 1.2 Paleta

**Petróleo vivo `#1F4D5A` e família: DISCORDO (do matiz, não da ideia).**
- O petróleo da marca é `#303F4A` = HSL 205°, 21%, 24%: um **azul**-ardósia. O proposto `#1F4D5A` = 193°, 49%, 24%: girou 12° para o ciano e dobrou a saturação. Na prática vira **teal**, a cor da Addepar (`#00494B`), que o próprio Diretor cita. Perde-se identidade e o logo ardósia ao lado parece erro (risco 6 que ele mesmo lista).
- O briefing diz "o petróleo pode ficar mais vivo", não "pode mudar de matiz".
- **Alternativa (mesma família azul, mais viva):**

| Token | Diretor | Proposta minha | HSL |
|---|---|---|---|
| `--petroleo` | `#1F4D5A` | **`#284B5D`** | 200°, 40%, 26% |
| `--abismo` | `#0F2830` | **`#11222C`** | 202°, 45%, 12% |
| `--abismo-2` | `#163640` | **`#1A313D`** | 201°, 40%, 17% |

Contrastes (calculados): calcário/`#284B5D` **7,96** (AAA); névoa `#C9D3D3`/`#284B5D` **6,09** (AA); calcário/`#11222C` **13,93**; névoa/`#1A313D` **8,86**; latão `#C29B5C`/`#284B5D` **3,61** (só gráfico e texto grande, igual à regra do Diretor). Ou seja, todas as regras de uso da tabela dele continuam válidas com os meus hex.

**Falta uma cor clara com matiz: CONCORDO COM AJUSTE.** O lado claro da proposta é todo bege (calcário, papel, areia). Para tirar o P&B sem escurecer o site, acrescento um token:
- `--bruma: #DCE3E5` (195°, 14%, 88%), um petróleo muito claro. Tinta sobre ela **11,20**; texto secundário `#55656C` **4,67** (AA); petróleo `#284B5D` **7,17**.
- Uso: 1 faixa por página no máximo, no lugar de uma faixa `--areia` (ex.: "Nosso compromisso" na home; "Como trabalhamos" em Quem somos; um produto sim, outro não em Produtos, alternando com areia). É assim que se ganha cor "de dia" sem mais blocos escuros.

**Tinta, texto secundário, papel, areia, névoa: CONCORDO.** Números conferidos. Ajuste: o `--latao-escuro #8A6528` dá **4,05 sobre areia** (reprova AA), dado que a tabela omitiu. Regra: `--latao-escuro` só sobre calcário (4,52) ou papel (4,82), nunca sobre areia.

**Cinza-azulado só decorativo: CONCORDO.** 3,43 sobre petróleo vivo, confirmado.

### 1.3 Cor de destaque: latão `#C29B5C`

**CONCORDO COM AJUSTE.**
- A família está certa. Testei mentalmente as alternativas: terracota (`#A85C44`) seria a mais "brasileira modernista", mas puxa para o vermelho e em backoffice vermelho lê como erro, o mesmo argumento do Diretor contra o bordô. Verde-água some no petróleo. Latão é o único quente que não sinaliza "perda".
- Hex mantido: em L 56% ele precisa dessa luminosidade para passar 3:1 sobre petróleo. Uma versão mais envelhecida (`#B08D57`) cai para 3,01 sobre petróleo, no limite.
- **O ajuste é de quantidade, e a proposta se contradiz aqui.** A regra diz "no máximo dois pontos de latão por tela", mas o hero sozinho teria 7 pulsos em latão + anel do núcleo + `signal-dot` do eyebrow + foco. Regra exata:
  - Pulsos de **entrada** (4 caminhos da esquerda) em névoa `#C9D3D3`; pulsos de **saída** (3 caminhos da direita) em latão. Semântica: dado bruto entra neutro, sai como valor. Isso dá 3 traços de latão em movimento, não 7.
  - Anel do núcleo: latão estático, 1 px, a 35% (ver movimento).
  - `signal-dot` em latão **só em fundo escuro**. Em fundo claro, latão sobre calcário dá 2,21:1: o ponto vira mancha amarelada sem leitura. Em claro o ponto é petróleo.
  - Hover de card de produto em latão: OK (é transitório).

### 1.4 Tipografia: Newsreader nos títulos

**CONCORDO COM AJUSTE.** Serifa nos títulos traz o "old money"; a pesquisa do Diretor sustenta isso. Mas:

1. **Newsreader puxa para jornal se for usada com itálico e pullquotes.** O nome não é acaso: foi desenhada para leitura de notícias. Em H1/H2 romano peso 400 com `opsz` alto ela fica elegante; somando itálico de ênfase, pullquote itálico, números do método em serifa 300 e resultado da simulação em serifa, o site vira revista. Regra: **serifa só em H1, H2 e iniciais dos retratos**. Remover:
   - "Ênfase em itálico, 1 por página": exige escolher palavras para destacar, o que muda a ênfase do texto que o dono pediu para manter. Corta.
   - Números do método `01`–`04` e resultado da simulação: ficam em **Manrope 600 com `tabular-nums`**. Número é dado, e dado é a voz de tecnologia. Serifa em "R$ 184.000" lê como manchete.
   - Pullquote: Newsreader **romano**, não itálico.
2. **Contradição interna:** a regra diz "serifada nunca em menu", e o menu mobile propõe "links em Newsreader 32 px". Fica Manrope 600 24 px.
3. **Peso real do arquivo.** Medi no Fontsource: Newsreader variável latin com eixos `opsz`+`wght` = **132 KB** (só romano; o itálico seria outro tanto); só `wght` = 58 KB (mas aí o `opsz` fica fixo no default de texto e o H1 em 80 px fica grosseiro). Pré-carregar 132 KB acima da dobra no 4G compete com o LCP. **Alternativa exata:** gerar uma vez, com `fonttools varLib.instancer`, uma instância estática `opsz=60, wght=400`, latin + latin-ext, em WOFF2 (~40–50 KB), e servir só ela. Sem itálico. É preparação de asset, não build. Manrope variável latin WOFF2: 24,8 KB (contra 385 KB de TTF hoje).
4. Plano B continua sendo Source Serif 4 (122 KB com `opsz`; mesma estratégia de instância), se no teste a Newsreader parecer editorial demais.

### 1.5 Layout e ritmo

**Regra "uma faixa escura a cada três blocos": DISCORDO da aplicação.** A própria tabela da home viola as duas regras: hero + faixa de rotinas são escuros encostados, CTA + rodapé também, e o total é 5 de 10. Alternativa:

| # | Bloco | Diretor | Minha proposta |
|---|---|---|---|
| 1 | Hero | abismo | abismo `#11222C` |
| 2 | Faixa de rotinas | petróleo | **calcário**, texto petróleo `#284B5D` 600, separadores em fio petróleo a 30%; fio superior e inferior `--fio` |
| 3 | O custo invisível | calcário | calcário |
| 4 | A solução | areia | areia |
| 5 | A conta (simulação) | petróleo | **petróleo `#284B5D`**, o bloco de cor do site |
| 6 | Nosso compromisso | calcário | **bruma `#DCE3E5`** |
| 7 | Por que a Altamira | areia | calcário |
| 8 | FAQ | calcário | areia |
| 9–10 | CTA + rodapé | abismo/petróleo + abismo | **um só final escuro contínuo**: CTA em abismo com foto, rodapé em abismo sem fio de separação forte |

Resultado: 3 momentos escuros (abertura, simulação, fechamento) em vez de 5, e a cor aparece em escuro (petróleo) e em claro (bruma).

**Aberturas claras em Produtos e Time, índice dos produtos na abertura: CONCORDO.** É a melhor ideia de layout da proposta.
**Zigue-zague 5/6 colunas nos produtos: CONCORDO.**
**Índice fixo lateral em Produtos: DISCORDO.** Quatro seções não justificam um terceiro sistema de navegação (header + índice da abertura + lateral). Corta; o índice da abertura basta.
**Espaçamento 120/80 px: CONCORDO.**

### 1.6 Movimento

Público: sócios e diretores de gestoras e family offices, muitos com 45+ anos, lendo no desktop do escritório ou no celular entre reuniões. Movimento deve provar processo, não entreter. O princípio do Diretor está certo; a lista está longa.

| Item | Veredito | Alternativa exata |
|---|---|---|
| Pulsos do diagrama | **CONCORDO COM AJUSTE** | Entrada em névoa, saída em latão (ver 1.3). Sem "rastro" com `stroke-opacity` decrescente: é mais um efeito. |
| Anel do núcleo pulsando (3,2 s, loop) | **DISCORDO** | Brilho que pulsa é o clichê visual de "IA". Anel estático de latão 1 px a 35%. Só os pulsos são contínuos no site inteiro. |
| Chips de saída entrando um a um | CONCORDO | |
| H1 dividido em linhas via JS | **DISCORDO** | Dividir antes da fonte web carregar gera quebras erradas e salto de layout; com leitor de tela exige duplicar texto. Animar o bloco `.hero-content` inteiro (opacity + 12 px, 0,8 s). |
| Faixa de rotinas em letreiro contínuo de 40 s | **DISCORDO** | Letreiro é linguagem de "parede de logos" de startup e obriga mecanismo de pausa (WCAG 2.2.2). Lista estática; no carregamento, os itens aparecem em sequência uma vez (60 ms entre eles). No mobile, rolagem horizontal como hoje. |
| Revelação `.reveal` com sequência nos filhos | CONCORDO | 70 ms é bom; limite de 6 filhos animados por grupo. |
| Fio do rótulo de seção se desenhando | CONCORDO | |
| Linha do método se desenhando | CONCORDO | |
| Contagem dos valores da simulação | CONCORDO COM AJUSTE | Contar só ao terminar de digitar (debounce de 250 ms), senão cada tecla reinicia a contagem. `role="status"` atualizado só no valor final, como ele propôs. |
| Linhas do mockup em sequência | CONCORDO | |
| Card sobe 2 px no hover | CONCORDO COM AJUSTE | Tira o deslocamento; fica só fio latão + sombra. Ele mesmo argumenta que "botão que pula é startup"; card que pula também. |
| Header some ao rolar para baixo | **DISCORDO** | Esconde o único CTA persistente ("Agendar diagnóstico") justamente na leitura longa, e é movimento não pedido. Header fixo como hoje, com o desfoque após 8 px. |
| FAQ com `interpolate-size` | CONCORDO | Só Chromium hoje; fallback abre direto. Aceitável. |
| Pausa global em `localStorage` | CONCORDO COM AJUSTE | Se só os pulsos forem contínuos, o botão segue existindo só no hero; persistência é bônus, não requisito. |

Saldo: 1 animação contínua (pulsos) em vez de 3.

### 1.7 Imagens

**Remover a retícula: CONCORDO.** É a principal causa do aspecto "jornal impresso".

**Duotone petróleo em todas as fotos: DISCORDO.**
- Tecnicamente, `mix-blend-mode: luminosity` sobre fundo petróleo não gera duotone: gera **monotom** petróleo (a luminância vem da foto, matiz e saturação vêm do fundo). As luzes não chegam ao calcário. Continua sendo uma foto de uma cor só.
- Estrategicamente, o dono reclama que o site parece preto e branco. Foto monocromática em petróleo é o mesmo problema em outro matiz. Private banks que o Diretor cita como referência (Pictet, Lombard Odier) usam foto **em cor natural, contida**.
- **Alternativa exata:**
  - Fotos de conteúdo (`backoffice`, `trust`, `about`, `cta-skyline`): cor natural dessaturada, `filter: saturate(.55) contrast(1.04)`, sem blend. Melhor ainda: aplicar o tratamento uma vez no arquivo (ImageMagick `-modulate 100,55`) e servir WebP + JPEG; tira o custo de `filter` em imagens grandes e elimina diferença entre navegadores.
  - Só a foto do hero (que é textura a ~22% atrás do diagrama) fica em monotom petróleo, e pode ser **pré-processada já escura e pequena**: 1600 px, WebP ~70–90 KB, no lugar dos 427 KB atuais.
- A regra "latão nunca na foto" continua.

**Troca de Pequim/Xangai por arquitetura brasileira na segunda etapa: CONCORDO.** O `cta-skyline` já é São Paulo. A troca do hero é a menos urgente (a 22% de opacidade ninguém reconhece Pequim); a de `trust.jpg` vale também para corrigir o recorte 4:5 de uma foto paisagem: buscar uma foto vertical de origem.

### 1.8 Componentes

- **Botões** (petróleo em claro, calcário em escuro, raio 2 px, sem `translateY`): **CONCORDO**. Ajuste: unificar raios em dois valores: 2 px (botão, campo, chip) e 4 px (card, mockup, mídia). Hoje há 3, 4, 5, 6 e 8 px.
- **Header** com ponto de latão no item ativo: **DISCORDO** (latão sobre calcário = 2,21; ponto invisível). Item ativo = sublinhado petróleo fixo, já basta.
- **Cards de produto**: **CONCORDO**, menos o deslocamento de 2 px.
- **Simulação**: **CONCORDO COM AJUSTE**. Cartão de resultado em abismo sobre seção petróleo tem 1,66:1 (hex do Diretor) ou 1,75:1 (meus hex) entre eles: precisa de fio `--fio-claro` ou o cartão "afunda". Números em Manrope 600 `tabular-nums`, não serifa. Valor em reais em latão sobre abismo (5,95): ótimo, é o lugar certo para o latão como texto.
- **Textura "papel de razão contábil" a 4% na simulação**: **DISCORDO**. Mais um efeito decorativo; o bloco já tem a cor como destaque. Fundo liso.
- **Mockups** com cabeçalho escuro de "janela": **CONCORDO**. `.flag` com barra de latão sobre areia: 2 px de latão em fundo claro é elemento não textual a 1,98:1 contra areia; aceitável só porque o texto já diz o estado (ele mesmo previu). OK.
- **Rodapé** com frase em Newsreader 28 px: **CONCORDO**.
- **Retratos do Time** em petróleo com iniciais em serifa: **CONCORDO**; sem o "padrão de linhas do diagrama" (detalhe que não paga o custo).
- **Diálogo**: **CONCORDO**.

### 1.9 Performance

**CONCORDO COM AJUSTE.** A proposta acerta no WOFF2 e no `srcset`, mas subestima a fonte serifada (132 KB, ver 1.4) e não ataca o maior peso, que são as fotos (1,8 MB de JPEG somadas; o hero de 427 KB é carregado com `fetchpriority="high"` para ficar quase invisível). Orçamento que proponho para a home, primeira carga: fontes ≤ 80 KB, hero ≤ 90 KB, total ≤ 600 KB. `backdrop-filter` no header pode ficar.

### 1.10 Acessibilidade

**CONCORDO** com quase tudo. Acréscimos:
- `--latao-escuro` nunca sobre areia (4,05).
- Foco: anel latão em escuro, petróleo em claro, `outline-offset: 3px`. OK. Em `--petroleo` o anel latão dá 3,61 (passa 3:1).
- Se o H1 não for dividido em `span`s, some o risco 8 da lista do Diretor.

### 1.11 Mobile

**CONCORDO COM AJUSTE.** Menu mobile em painel de altura total em abismo é bom, mas com Manrope 24 px (ver 1.4). Sem letreiro, a faixa de rotinas continua com rolagem horizontal nativa. Simulação em uma coluna já existe. Testar H1 em Newsreader a 42 px em 360 px de largura: "backoffice." pode quebrar sozinho na linha; resolver com `text-wrap: balance` (suporte amplo desde 2024), sem mexer no texto.

### 1.12 Implementável sem build?

**CONCORDO.** Tudo é CSS/JS puro. As únicas etapas "fora do navegador" são de preparação de asset, executadas uma vez e commitadas: instância da fonte (fonttools), conversão de imagens (ImageMagick/cwebp). Recomendo registrar os comandos num comentário no `CREDITS.txt` para quem for repetir.

---

## 2. Divergências principais a resolver com o Diretor

1. **Matiz do petróleo.** `#1F4D5A` (193°, teal) se afasta do azul-ardósia da marca e lembra Addepar. Proposta: `--petroleo #284B5D`, `--abismo #11222C`, `--abismo-2 #1A313D` (matiz 200–202°), com os mesmos contrastes AA/AAA e as mesmas regras de uso.
2. **Quantidade de escuro.** A proposta mantém 5 de 10 blocos escuros na home, com escuros encostados (contrariando a própria regra). Proposta: 3 momentos escuros (hero; simulação em petróleo; CTA + rodapé contínuos), faixa de rotinas em calcário, e um novo claro com cor, `--bruma #DCE3E5`, em uma faixa por página.
3. **Fotos.** Duotone/monotom petróleo em todas mantém o "preto e branco" com outro matiz, e o `luminosity` não faz o que o texto promete. Proposta: cor natural a 55% de saturação, processada no arquivo; monotom só no hero, que é textura.
4. **Movimento contínuo e efeitos.** Cortar letreiro, anel pulsante, H1 dividido, header que some, card que sobe e textura de razão. Fica uma única animação contínua (pulsos, com latão só nas saídas) e animações de entrada únicas.
5. **Alcance da serifa.** Newsreader só em H1/H2 (e iniciais dos retratos), romana, instância estática `opsz 60 / wght 400` (~45 KB). Números (método e simulação) em Manrope `tabular-nums`. Sem itálico de ênfase, sem serifa no menu mobile.

## 3. Onde concordo sem ressalvas

Diagnóstico do excesso de preto e da retícula; fim do branco puro (papel `#F7F4EE`) e da areia no lugar do `--tint`; um único acento, quente, e o latão como família; serifa + sans; tinta `#1C2B33` e texto secundário `#55656C`; simulação como momento de cor do site; aberturas claras em Produtos e Time com índice dos produtos; botões sem salto e raio pequeno; regras de "o que NÃO fazer" (seção 4 do Diretor); ordem de implementação começando pelos tokens; troca das fotos estrangeiras numa segunda etapa.
