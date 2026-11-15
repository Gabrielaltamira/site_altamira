# Altamira Brasil: especificação final de design (consenso)

Data: 16 nov. 2026. Consenso entre Direção de Design e revisão de UX.
Este documento é **autossuficiente**: o desenvolvedor implementa a partir daqui, sem ler `01-diretor-proposta.md` nem `02-critica-ux.md`.

Restrições do dono, que valem acima de qualquer regra deste documento:
1. Todo o texto atual fica intacto: nenhuma palavra muda, sai ou entra.
2. O petróleo fica mais vivo, mas dentro da marca.
3. O site sai do "preto e branco".
4. Uma cor de destaque, usada só em pontos.
5. O site é ativo e dinâmico, mas elegante, "old money" e nada chamativo.

Escopo: estética (cor, tipografia, layout, movimento, imagem). HTML, CSS e JS puros em `dist/`, sem build. As únicas etapas fora do navegador são de preparação de arquivos (fontes e imagens): rodam uma vez e o resultado é commitado.

---

## 0. Divergência → decisão final → por quê

| # | Divergência | Decisão final | Por quê |
|---|---|---|---|
| 1 | **Matiz do petróleo.** Diretor: `#1F4D5A` (193°). UX: `#284B5D` (200°). | **Aceita a proposta de UX:** `--petroleo #284B5D`, `--abismo #11222C`, `--abismo-2 #1A313D`. | O dono pediu o petróleo "mais vivo", não outro matiz. O `#1F4D5A` girou 12° para o ciano e virou teal, perto da Addepar. O `#284B5D` fica a 5° do `#303F4A` da marca e quase dobra a saturação (40% contra 21%), então ganha vida sem sair da família. Os contrastes ficam iguais ou melhores (calcário sobre petróleo: 7,96; calcário sobre abismo: 13,93). O logo ardósia deixa de parecer "erro" ao lado. |
| 2 | **Quantidade de escuro.** Diretor: 5 de 10 blocos escuros na home. UX: 3 momentos escuros + `--bruma #DCE3E5`. | **Aceita:** 3 momentos escuros na home (hero; simulação; CTA + rodapé contínuos). Faixa de rotinas em calcário. `--bruma #DCE3E5` em **no máximo uma faixa por página**. **Ajuste do Diretor:** a bruma nunca encosta em outra faixa fria nem em uma faixa escura; fica sempre entre faixas quentes (calcário/areia). | A crítica está certa: a minha própria tabela violava a regra que eu escrevi. O que dá vida é croma, não área escura. A bruma leva a cor ao lado claro. O risco dela é ler como cinza: com 15% de saturação, isolada, ela perde. Entre dois quentes, o contraste de temperatura a faz ler como "petróleo claro". Testei uma bruma mais saturada (`#D5E0E3`), mas o texto secundário cai para 4,50:1, sem margem. Fica `#DCE3E5`. |
| 3 | **Fotos.** Diretor: duotone petróleo via `mix-blend-mode: luminosity`. UX: cor natural dessaturada. | **Aceita:** fotos de conteúdo em **cor natural com 55% de saturação**, processadas no arquivo. Só o hero, que é textura, fica em monotom petróleo, também processado no arquivo. Retícula removida em todas. | A crítica técnica procede: `luminosity` sobre petróleo gera monotom, não duotone. Uma foto monocromática repete o "P&B" em outro matiz. Cor natural contida é o padrão dos private banks de referência (Pictet, Lombard Odier). Processar no arquivo elimina diferenças entre navegadores e corta peso: o hero cai de 427 KB para cerca de 80 KB. |
| 4 | **Movimento.** Diretor: 3 animações contínuas + muitas de entrada. UX: só os pulsos. | **Meio-termo:** **uma única animação contínua** (os pulsos do diagrama, com névoa na entrada e latão na saída). **Saem:** anel pulsante, letreiro, H1 dividido por linha, header que some, card que sobe, textura de razão. **Ficam** as animações de entrada, que rodam uma vez cada: revelação em sequência, fio de seção, linha do método, linhas dos mockups, chips de saída, rotinas em sequência, contagem da simulação. | O dono pediu "ativo e dinâmico". Só os pulsos deixariam o resto do site estático. Mantenho o movimento que **mostra processo e acontece uma vez** quando o conteúdo entra na tela: é dinâmico sem distrair na leitura. Aceito cortar tudo o que é loop ou efeito: brilho pulsante é clichê de "IA", e letreiro é linguagem de startup que exige mecanismo de pausa. |
| 5 | **Alcance da serifa.** Diretor: Newsreader variável em títulos, números, itálico e pullquote. UX: instância estática `opsz 60 / wght 400`, só H1/H2, sem itálico. | **Aceita com ajuste:** Newsreader **romana, instância estática única `opsz 48 / wght 400`**, sem itálico. Usos: H1, H2, pullquote (romana) e iniciais dos retratos. Todos os números (método, simulação, mockups) em Manrope 600 `tabular-nums`. Menu mobile em Manrope. | Concordo: com itálico e números em serifa, o site vira revista, e número é dado (voz de tecnologia). **Meu ajuste:** `opsz 48` em vez de 60. O H2 aparece cinco vezes mais que o H1 e desce a 32 px no celular. Em 32 px, o corte de 60 tem traços finos demais em telas Windows sem retina. O 48 continua elegante em 80 px e segura bem 32 px. É um arquivo só, de cerca de 45 KB. |
| 6 | Latão no hero (7 pulsos + anel + ponto) contra a regra de "no máximo 2 pontos por tela" | **Aceita:** pulsos de entrada em névoa, de saída em latão (3 traços). Anel do núcleo em latão **estático**, 1 px, a 35%. | Resolve a contradição e dá sentido ao acento: o dado bruto entra neutro e sai como valor. |
| 7 | Latão em fundo claro (ponto no menu ativo, `signal-dot` no claro) | **Aceita:** em fundo claro, ponto e item ativo ficam em **petróleo**. Latão só em fundo escuro, exceto o fio de hover do card e a barra de `.flag`, sempre com texto ao lado. | Latão sobre calcário dá 2,21:1: some. |
| 8 | Índice fixo lateral em Produtos | **Cortado.** Fica só o índice na abertura da página. | Quatro seções não justificam um terceiro sistema de navegação. |
| 9 | Contagem da simulação a cada tecla | **Aceita:** debounce de 250 ms; `role="status"` atualizado só com o valor final. | Evita reiniciar a contagem a cada dígito e anúncios repetidos no leitor de tela. |
| 10 | Pausa global persistente | **Meio-termo:** o botão fica só no hero, controla os pulsos e a escolha é guardada em `localStorage` (com `try/catch`). | Custa 5 linhas e respeita quem pausou, também na volta à home. |
| 11 | Raios de borda | **Aceita:** dois valores, 2 px (botão, campo, chip) e 4 px (card, mockup, mídia, retrato). | Hoje há cinco valores (3, 4, 5, 6 e 8 px). |
| 12 | `--latao-escuro` sobre areia | **Aceita:** proibido (4,05:1). Só sobre calcário (4,52) ou papel (4,82). | Reprova AA. |

---

## 1. Tokens CSS finais

Substituir o bloco `:root` de `dist/styles.css` por:

```css
:root{
  /* Escuros (família petróleo, matiz 200–202°) */
  --abismo:#11222C;      /* substitui --black #0C1115 */
  --abismo-2:#1A313D;    /* substitui --black-2 #141B20 */
  --petroleo:#284B5D;    /* petróleo vivo: superfície de cor e botão principal */
  --ardosia:#303F4A;     /* marca: só logo, favicon */

  /* Claros (quentes + um frio) */
  --calcario:#F0EDE5;    /* base (mantido) */
  --papel:#F7F4EE;       /* substitui todo #FFF */
  --areia:#E6E1D6;       /* substitui --tint #E7E5DE */
  --bruma:#DCE3E5;       /* petróleo claro: 1 faixa por página no máximo */

  /* Texto */
  --tinta:#1C2B33;       /* texto principal no claro (substitui --slate e --ink como texto) */
  --texto-2:#55656C;     /* texto secundário no claro (substitui --muted) */
  --nevoa:#C9D3D3;       /* texto secundário no escuro (substitui --on-dark) */
  --cinza-azulado:#91A0A6; /* decoração; texto só sobre --abismo e --abismo-2 */

  /* Destaque */
  --latao:#C29B5C;
  --latao-escuro:#8A6528; /* texto pequeno raro, só sobre calcário ou papel */

  /* Fios */
  --fio:rgba(28,43,51,.16);
  --fio-forte:rgba(28,43,51,.32);
  --fio-claro:rgba(240,237,229,.14);
  --fio-latao:rgba(194,155,92,.55);

  /* Forma e movimento */
  --raio-s:2px; --raio-m:4px;
  --ease:cubic-bezier(.2,.7,.2,1);
  --ease-out:cubic-bezier(.16,1,.3,1);
  --dur-1:.2s; --dur-2:.45s; --dur-3:.8s;

  /* Fontes */
  --serif:"Newsreader Display",Georgia,"Times New Roman",serif;
  --sans:Manrope,"Helvetica Neue",Arial,sans-serif;

  /* Textura (só no hero) */
  --pontos-claros:radial-gradient(rgba(240,237,229,.07) 1px,transparent 1.5px) 0 0/22px 22px;
}
```

**Migração de variáveis antigas** (buscar e trocar em `styles.css`):

| Antigo | Novo |
|---|---|
| `--black` | `--abismo` |
| `--black-2` | `--abismo-2` |
| `--slate` usado como cor de texto, borda ou sublinhado | `--tinta` |
| `--slate` usado como fundo de botão em hover | `--petroleo` |
| `--ink` | `--tinta` |
| `--muted` | `--texto-2` |
| `--tint` | `--areia` |
| `--paper` | `--papel` |
| `--on-dark` | `--nevoa` |
| `--bluegray` | `--cinza-azulado` |
| `--limestone` | `--calcario` |
| `--line` | `--fio` |
| `--line-light` | `--fio-claro` |
| `--line-dark` | `--fio-claro` |
| `#fff`, `#e1e3df`, `#d3d5d1`, `#e8e9e3` | `--papel`, `--fio`, `--fio`, `--areia` (respectivamente) |
| `--halftone`, `--dots-dark` | remover |
| `--dots-light` | `--pontos-claros` (só no `.hero`) |
| `rgba(12,17,21,…)` em sombras e backdrop | `rgba(17,34,44,…)` |

Nos quatro HTML: `<meta name="theme-color" content="#11222C">`.

---

## 2. Regras de cor

### 2.1 Superfícies

| Superfície | Uso | Texto principal | Texto secundário |
|---|---|---|---|
| `--abismo` | Hero da home, abertura de Quem somos, CTA final da home, rodapé, menu mobile | calcário (13,93) | névoa (10,66) ou cinza-azulado (6,04) |
| `--petroleo` | Simulação (home), CTA das páginas internas, retratos do Time, botão principal | calcário (7,96) | névoa (6,09). **Nunca cinza-azulado (3,45)** |
| `--abismo-2` | Campos, chips e cabeçalho de mockup sobre escuro | calcário (11,58) | névoa (8,86), cinza-azulado (5,02) |
| `--calcario` | Base | tinta (12,44) | texto-2 (5,18) |
| `--papel` | Cards, mockups, linhas de tabela, hover do botão claro | tinta (13,26) | texto-2 (5,52) |
| `--areia` | Faixas alternadas | tinta (11,16) | texto-2 (4,65; não usar abaixo de 14 px) |
| `--bruma` | 1 faixa por página | tinta (11,20) | texto-2 (4,67; não usar abaixo de 14 px) |

Regras de ritmo:
- **No máximo três momentos escuros por página.** Um "momento" pode ser formado por blocos escuros encostados, como CTA + rodapé.
- Dois blocos escuros separados nunca ficam a menos de dois blocos claros de distância.
- A bruma fica sempre entre faixas quentes (calcário ou areia). Nunca encosta em um escuro nem em outra faixa fria.
- Não usar `#000`, `#0C1115` nem `#FFF` em nenhum lugar.

### 2.2 Cor de destaque: latão `#C29B5C`

**Onde aparece (lista fechada):**
1. Pulsos de **saída** do diagrama do hero (3 caminhos à direita).
2. Anel estático do núcleo do diagrama (1 px, opacidade 35%).
3. `.signal-dot` **em fundo escuro** (eyebrow do hero e eyebrows de CTAs). Em fundo claro, o ponto é petróleo.
4. Valor em reais da simulação (`#calc-money`), em texto latão sobre abismo (6,31:1), com um fio de 2 px em latão embaixo.
5. Traço curto (24 × 2 px) acima de cada número do método `01`–`04`.
6. Fio superior dos cards de produto, **só em hover e foco**.
7. Barra esquerda de 2 px em `.mock-row.flag`. O texto já informa o estado; a barra é reforço.
8. Anel de foco `:focus-visible` **em fundo escuro**.
9. Hover do `.button-light`: fio inferior interno de 2 px.
10. Pullquote de Quem somos: fio vertical de 2 px à esquerda.
11. Ponto de 4 px antes do copyright no rodapé.

**Onde não aparece:** fundo de qualquer coisa (botão, seção, card, chip), título, texto corrido, logo, fotos, menu, texto sobre fundo claro (exceto `--latao-escuro`, que não tem uso previsto hoje). Na prática, não mais que **dois elementos de latão visíveis na mesma tela**, contando os 3 pulsos de saída como um.

---

## 3. Tipografia

### 3.1 Famílias
- **Newsreader** (Production Type, SIL OFL 1.1): uma instância estática romana, `opsz 48`, `wght 400`. Nome no CSS: `"Newsreader Display"`.
- **Manrope** (SIL OFL 1.1): arquivo variável WOFF2, pesos 400–700.

### 3.2 Hierarquia

| Uso | Família | Tamanho | Peso | Entrelinha | Tracking |
|---|---|---|---|---|---|
| H1 hero | serif | `clamp(42px,5.4vw,80px)` | 400 | 1,04 | -0,02em |
| H1 páginas internas | serif | `clamp(40px,5vw,72px)` | 400 | 1,06 | -0,02em |
| H2 (inclui CTA e diálogo) | serif | `clamp(32px,3.6vw,52px)` | 400 | 1,1 | -0,015em |
| Pullquote (Quem somos) | serif | `clamp(26px,2.8vw,36px)` | 400 | 1,3 | -0,01em |
| Iniciais dos retratos | serif | `clamp(40px,4.5vw,64px)` | 400 | 1 | -0,01em |
| H3, nome de pessoa | sans | 18–22 px | 600 | 1,3 | -0,01em |
| Nome de produto (ALTCLEAN…) | sans | 12–13 px, caixa-alta | 700 | 1,4 | 0,12em |
| Corpo | sans | 16 px | 400 | 1,7 | 0 |
| Lead e descrição do hero | sans | 18–19 px (17 px ≤ 560 px) | 400 | 1,6 | 0 |
| Eyebrow e rótulo de seção | sans | 12 px, caixa-alta | 600 | 1,5 | 0,14em |
| Menu, botões, links | sans | 15 px (menu mobile: 24 px) | 600 | 1,3 | 0 |
| Números: método, simulação, mockups | sans `font-variant-numeric:tabular-nums lining-nums` | método 32 px; simulação `clamp(32px,3.6vw,48px)`; mockup 14–20 px | 600 | 1,1 | -0,02em |

Regras:
- A serif nunca aparece abaixo de 24 px, nem em botão, menu (incluindo o mobile), rótulo, campo, número ou H3.
- Sem itálico em nenhum lugar.
- Aplicar `text-wrap: balance` em H1 e H2, e `text-wrap: pretty` em `.lead`. As quebras ruins se resolvem com largura máxima, nunca mudando o texto.
- Larguras máximas: H1 em 16ch (hero) e 18ch (internas); H2 em 22ch; lead em 60ch.

### 3.3 Preparação das fontes (uma vez, commitar o resultado)

Requisitos: Python 3 com `pip install fonttools brotli`.

1. Baixar os TTF variáveis oficiais do repositório `google/fonts` no GitHub:
   - `ofl/newsreader/Newsreader[opsz,wght].ttf` e `ofl/newsreader/OFL.txt`
   - `ofl/manrope/Manrope[wght].ttf` (a licença da Manrope já está em `dist/assets/Manrope-OFL.txt`)
2. Gerar a instância estática da Newsreader:
   ```sh
   fonttools varLib.instancer "Newsreader[opsz,wght].ttf" opsz=48 wght=400 -o newsreader-48-400.ttf
   ```
3. Criar os subconjuntos latin + latin-ext em WOFF2:
   ```sh
   U="U+0000-00FF,U+0100-024F,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+FEFF,U+FFFD"
   pyftsubset newsreader-48-400.ttf --unicodes="$U" --layout-features='kern,liga,lnum,pnum' --flavor=woff2 --output-file=newsreader-display.woff2
   pyftsubset "Manrope[wght].ttf" --unicodes="$U" --layout-features='kern,liga,lnum,pnum,tnum' --flavor=woff2 --output-file=manrope-var.woff2
   ```
4. Copiar para `dist/assets/fonts/`: `newsreader-display.woff2` (meta: ≤ 50 KB), `manrope-var.woff2` (meta: ≤ 40 KB) e `Newsreader-OFL.txt`. Apagar os 4 `manrope-*.ttf`.
5. Registrar os comandos acima em `dist/assets/fonts/README.txt`.
6. CSS:
   ```css
   @font-face{font-family:Manrope;src:url('/assets/fonts/manrope-var.woff2') format('woff2');font-weight:400 700;font-display:swap}
   @font-face{font-family:"Newsreader Display";src:url('/assets/fonts/newsreader-display.woff2') format('woff2');font-weight:400;font-style:normal;font-display:swap}
   @font-face{font-family:"Newsreader Fallback";src:local(Georgia);size-adjust:96%;ascent-override:92%;descent-override:24%}
   ```
   Ajustar `size-adjust` e os overrides comparando visualmente o H1 com e sem a fonte carregada, e acrescentar `"Newsreader Fallback"` ao `--serif`, antes de Georgia.
7. Nos quatro HTML, trocar o `preload` atual por:
   ```html
   <link rel="preload" href="/assets/fonts/manrope-var.woff2" as="font" type="font/woff2" crossorigin>
   <link rel="preload" href="/assets/fonts/newsreader-display.woff2" as="font" type="font/woff2" crossorigin>
   ```

---

## 4. Layout por página

Grade: margem lateral de 5% no desktop e 6% em ≤ 900 px. Largura máxima do conteúdo: 1320 px, centralizada (`.section > *` ou um wrapper). Espaço vertical das seções: 120 px no desktop, 80 px em ≤ 900 px.

### 4.1 Início (`index.html`)

| # | Bloco (classe atual) | Fundo | Especificação |
|---|---|---|---|
| 1 | Hero (`.hero`) | `--abismo` + `--pontos-claros` mascarado (como hoje) + brilho radial `radial-gradient(ellipse at 72% 45%, rgba(40,75,93,.55), transparent 60%)` | **Momento escuro 1.** H1 em serif. Eyebrow em névoa com `signal-dot` latão. Foto do hero em monotom petróleo (ver 6.3) a 35% de opacidade, com a máscara atual. Diagrama: linhas em `rgba(201,211,211,.22)`; pulsos de entrada em névoa e de saída em latão; nós em cinza-azulado; chips de entrada em `--abismo-2` com `--fio-claro`; chips de saída em calcário com texto tinta; núcleo em calcário com anel latão estático. Botão `.button-light` e link "Conheça os produtos" em calcário. |
| 2 | Faixa de rotinas (`.routine-strip`) | `--calcario`, com fio `--fio` em cima e embaixo | Texto em petróleo, Manrope 600 12 px, 0,16em. Separador `·` em petróleo a 40%. Os itens aparecem em sequência uma vez (ver movimento). Rolagem horizontal nativa no mobile, como hoje. |
| 3 | O custo invisível (`.split-media`) | `--calcario` | Foto em cor dessaturada. Números `01`–`03` em Manrope 600 `tabular-nums`, petróleo. Eyebrow com `signal-dot` petróleo. Remover `.dots-corner`. |
| 4 | A solução (`#produtos`) | `--areia` | Cards em papel (ver 7.3). Quatro colunas; duas em ≤ 1240 px; uma em ≤ 560 px. |
| 5 | A conta (`#conta`, `.section-dark`) | `--petroleo`, liso | **Momento escuro 2.** Ver 7.4. Renomear a classe para `.section-petroleo`. |
| 6 | Nosso compromisso (`#metodo`) | `--bruma` | Linha horizontal de 1 px em `--fio-forte` ligando os quatro passos, que se desenha ao entrar. Número em Manrope 600 32 px petróleo, com traço latão 24 × 2 px acima. No mobile, a linha fica vertical à esquerda. |
| 7 | Por que a Altamira (`.split-media.reverse`) | `--calcario` | `signal-dot` em petróleo. Foto em cor dessaturada. |
| 8 | FAQ (`#perguntas`) | `--areia` | H2 em serif. Ícone `+` em linha fina de 1,5 px que gira 45°. Resposta abre com altura animada onde houver suporte. |
| 9 | CTA (`#agendar`, `.cta-image`) | `--abismo` + foto `cta-skyline` em cor dessaturada, com camada `linear-gradient(90deg, rgba(17,34,44,.92) 0%, rgba(17,34,44,.80) 55%, rgba(17,34,44,.62) 100%)` | **Momento escuro 3**, contínuo com o rodapé. H2 em serif `clamp(36px,4.6vw,64px)`. Eyebrow com `signal-dot` latão. |
| 10 | Rodapé | `--abismo` | Ver 7.6. Entre CTA e rodapé, apenas um fio `--fio-claro`, sem mudança de fundo. |

### 4.2 Produtos (`produtos.html`)

| Bloco | Fundo | Especificação |
|---|---|---|
| Abertura (`.page-hero`) | `--calcario` | Duas colunas (7/5). Esquerda: eyebrow em petróleo, H1 em serif tinta, lead em texto-2. Direita: índice dos 4 produtos como lista de links-âncora (`#altclean`, `#alt1`, `#altharness`, `#altcrew`), cada um com fio inferior `--fio`, nome em Manrope 700 13 px caixa-alta e seta; no hover, fio em petróleo e seta andando 3 px. Os nomes vêm de rótulos que já existem na página; não é texto novo. Em ≤ 900 px, o índice vai para baixo do lead. Fio `--fio` separa a abertura do primeiro produto. |
| ALTCLEAN | `--calcario` | Texto à esquerda (5 colunas), mockup à direita (6 colunas). |
| ALT1 | `--bruma` | Invertido: mockup à esquerda, texto à direita. Única faixa de bruma da página, entre dois calcários. |
| ALTHARNESS | `--calcario` | Como ALTCLEAN. |
| ALTCREW | `--areia` | Invertido. |
| CTA (`.cta-section`) | `--petroleo` | Botão `.button-light`. Eyebrow com `signal-dot` latão. |
| Rodapé | `--abismo` | Contínuo com o CTA, separado por um fio `--fio-claro`. |

No mobile (≤ 900 px), o texto sempre vem antes do mockup.

### 4.3 Quem somos (`quem-somos.html`)

| Bloco | Fundo | Especificação |
|---|---|---|
| Abertura (`.page-hero-overlap`) | `--abismo` | **Momento escuro 1.** H1 em serif calcário; lead em névoa. Sem pontos. |
| Foto larga (`.media-band`) | sobreposta | Foto `about` em cor dessaturada, raio 4 px. Corrigir para 21:9 com `object-position:center 40%`. |
| História (`.story`) | `--calcario` | H2 em serif. Corpo em Manrope 18 px. Pullquote em serif romana, tinta, com fio vertical latão de 2 px e `padding-left:28px`. |
| Como trabalhamos | `--areia` | Três colunas com fios `--fio`; rótulo de seção em tinta. |
| CTA | `--petroleo` | **Momento escuro 2**, contínuo com o rodapé. |
| Rodapé | `--abismo` | |

Esta página não usa bruma: o único lugar possível ("Como trabalhamos") encosta no CTA escuro, o que viola a regra.

### 4.4 Time (`time.html`)

| Bloco | Fundo | Especificação |
|---|---|---|
| Abertura | `--calcario` | H1 em serif tinta, eyebrow petróleo, lead texto-2. Fio `--fio` na base. |
| Sócios e equipe | `--areia` | Retratos em petróleo (ver 7.7). Sócios em 2 colunas (5:4); equipe em 3 colunas (4:5); 1 coluna em ≤ 560 px (1:1). |
| CTA | `--petroleo` | **Momento escuro 1**, contínuo com o rodapé. |
| Rodapé | `--abismo` | |

Esta página não usa bruma: os retratos em petróleo já trazem a cor.

---

## 5. Movimento

Princípio: o movimento mostra processo e acontece uma vez. **A única animação contínua do site são os pulsos do diagrama do hero.** Animar só `transform`, `opacity` e `stroke-dashoffset`.

| Elemento | Comportamento | Duração / curva | Gatilho |
|---|---|---|---|
| Pulsos do diagrama | Os 7 caminhos de `.flow-pulses` continuam (dash `4 96`, `pathLength=100`). Caminhos 1–4 (entrada): `stroke: var(--nevoa)`. Caminhos 5–7 (saída): `stroke: var(--latao)`. Sem rastro. | 5,6 s linear, contínuo | Carregamento. Pausável. |
| Anel do núcleo | **Estático.** Substituir o `box-shadow` atual de `.flow-core` por `outline:1px solid rgba(194,155,92,.35); outline-offset:14px` | — | — |
| Bloco do hero | `.hero-content` sobe 12 px e aparece (bloco inteiro, sem dividir o texto) | 0,8 s `--ease-out` | Carregamento |
| Chips de saída | Entram 12 px da direita, um de cada vez, depois do bloco do hero | 0,6 s `--ease-out`; atrasos 0,6 / 0,75 / 0,9 s | Carregamento, uma vez |
| Faixa de rotinas | Itens aparecem em sequência (`opacity` 0→1, `translateY` 6 px→0) | 0,5 s; 60 ms entre itens | Ao entrar na tela, uma vez |
| `.reveal` | Sobe 16 px e aparece. Em grids (`.product-cards`, `.method-grid`, `.card-row`, `.team-grid`, `.item-list`), os filhos entram em sequência, até 6 por grupo | 0,8 s `--ease-out`; 70 ms entre filhos | `IntersectionObserver`, threshold 0,12, uma vez |
| Fio de `.section-label` | `::after` em `--fio-forte` cresce com `scaleX` 0→1, origem à esquerda | 1,0 s `--ease-out` | Ao entrar, uma vez |
| Linha do método | Linha `scaleX` 0→1; cada número passa de texto-2 para petróleo quando a linha chega nele | 1,4 s no total | Ao entrar, uma vez |
| Simulação | Os números contam do valor anterior ao novo com `requestAnimationFrame` | 0,45 s `--ease-out`; debounce de 250 ms após a última tecla | Evento `input` |
| Linhas dos mockups | Entram em sequência; a barra latão da `.flag` cresce (`scaleY` 0→1) por último | 0,5 s cada; 90 ms entre linhas | Ao entrar, uma vez |
| Card de produto | Fio superior vira latão; sombra `0 24px 40px -32px rgba(17,34,44,.45)`. **Sem deslocamento.** | 0,25 s | Hover / `:focus-within` |
| Botões | Muda o fundo; a seta desliza `translate(2px,-2px)`. **O botão não se move.** | 0,2 s | Hover / foco |
| Links de texto | Fio inferior passa de 30% para 100%; a seta anda 3 px | 0,2 s | Hover / foco |
| Header | Fundo calcário a 88% + `backdrop-filter: blur(12px)` após 8 px de rolagem (como hoje). **Sempre visível.** | 0,3 s | Rolagem |
| FAQ | `details::details-content` com `interpolate-size: allow-keywords` e transição de `block-size`; sem suporte, abre direto | 0,35 s | Clique |
| Menu mobile | Painel aparece (`opacity`); links sobem 8 px em sequência | 0,3 s; 40 ms entre links | Clique |

### 5.1 Pausa e redução de movimento
- Botão `#motion-toggle` (já existe no hero): pausa e retoma os pulsos (`animation-play-state`). Guardar o estado em `localStorage` com a chave `altamira-motion`, sempre dentro de `try/catch`. Na carga, se o valor for `paused`, aplicar `body.motion-paused` e ajustar `aria-pressed` e o rótulo.
- `@media (prefers-reduced-motion: reduce)`:
  - pulsos ocultos (`.flow-pulses{display:none}`), linhas estáticas, e os nós dos caminhos de saída em latão;
  - nenhuma revelação: `.js-motion` não é aplicado (já é assim em `app.js`), e os fios e linhas aparecem completos;
  - contagem da simulação desligada (valor final direto);
  - hovers trocam só a cor, sem `transform`;
  - `html{scroll-behavior:auto}`; botão de pausa oculto.
- Nada pisca mais de 3 vezes por segundo.

### 5.2 Notas de JS (`app.js`)
- Reaproveitar o `IntersectionObserver` existente. Para sequência em grids, definir `style.setProperty('--i', index)` em cada filho e usar `transition-delay: calc(var(--i) * 70ms)` no CSS.
- Contagem: guardar o último valor numérico e interpolar com `easeOutCubic`. Escrever o texto formatado (`toLocaleString('pt-BR', …)`) em um `<span aria-hidden="true">` visual durante a animação, e o valor final no elemento dentro de `role="status"` só no fim. Alternativa mais simples: animar o próprio `strong` e marcar o `role="status"` com `aria-busy="true"` durante a animação.

---

## 6. Imagens

### 6.1 Decisão
- **Remover a retícula** (`.media::after` com `--halftone`) e o `filter: grayscale(1)` atual.
- **Fotos de conteúdo** (`backoffice`, `trust`, `about`, `cta-skyline`): **cor natural dessaturada a 55%**, aplicada no arquivo.
- **Foto do hero** (`hero-city`): **monotom petróleo** aplicado no arquivo, porque funciona como textura.
- O latão nunca entra nas fotos.
- Segunda etapa, sem bloquear o lançamento: trocar `trust.jpg` (Xangai, paisagem recortada em 4:5) por uma foto **vertical** de arquitetura modernista brasileira (concreto, brise-soleil, pilotis). Depois, trocar `hero-city.jpg` (Pequim). Licença Unsplash/Pexels, registrada em `CREDITS.txt`. Evitar cartões-postais, pessoas sorrindo para telas, gráficos de bolsa, moedas e "cérebros de IA".

### 6.2 Processo (ImageMagick 7 + cwebp, uma vez)

Rodar a partir de uma pasta de trabalho com os originais; gravar o resultado em `dist/assets/img/`.

```sh
# Fotos de conteúdo: 55% de saturação, contraste leve, duas larguras, JPEG + WebP
for f in backoffice trust about cta-skyline; do
  for w in 1600 900; do
    magick "$f.jpg" -resize "${w}x>" -modulate 100,55,100 -sigmoidal-contrast 2,50% \
      -strip -interlace Plane -quality 80 "$f-$w.jpg"
    cwebp -q 76 -m 6 "$f-$w.jpg" -o "$f-$w.webp"
  done
done

# Hero: monotom petróleo (sombra = abismo, luz = petróleo claro), escuro e leve
for w in 1600 900; do
  magick hero-city.jpg -resize "${w}x>" -colorspace Gray -auto-level \
    +level-colors "#11222C","#7F98A4" -strip -quality 72 "hero-city-$w.jpg"
  cwebp -q 68 -m 6 "hero-city-$w.jpg" -o "hero-city-$w.webp"
done
```
Metas de peso: hero-1600.webp ≤ 90 KB; cada foto de conteúdo em 1600 px ≤ 160 KB (WebP). Registrar os comandos no fim de `CREDITS.txt`.

### 6.3 HTML e CSS

```html
<div class="media media-portrait reveal">
  <picture>
    <source type="image/webp" srcset="/assets/img/backoffice-900.webp 900w, /assets/img/backoffice-1600.webp 1600w" sizes="(max-width:900px) 88vw, 42vw">
    <img src="/assets/img/backoffice-1600.jpg" srcset="/assets/img/backoffice-900.jpg 900w, /assets/img/backoffice-1600.jpg 1600w"
         sizes="(max-width:900px) 88vw, 42vw" alt="(alt atual, sem mudança)" width="1600" height="2400" loading="lazy" decoding="async">
  </picture>
</div>
```
- `width` e `height` sempre com as dimensões **reais** do arquivo gerado (hoje vários estão errados, ex.: `about.jpg` declarado 1800×771, real 1800×1200).
- Os textos `alt` atuais não mudam.
- Hero: tirar o `fetchpriority="high"` da foto do hero, que é decorativa (o LCP é o H1). Usar `loading="eager"` e `decoding="async"`.

```css
.media{position:relative;overflow:hidden;border-radius:var(--raio-m);background:var(--areia)}
.media picture,.media img{display:block;width:100%;height:100%}
.media img{object-fit:cover}
.hero-media{opacity:.35}          /* o arquivo já vem em monotom petróleo */
.cta-image .media-bg img{opacity:1} /* o gradiente do ::before cuida da leitura */
.split-media .media img[src*="trust"]{object-position:center 35%}
```
Remover `.media::after` e o `filter`.

---

## 7. Componentes

### 7.1 Header
- Altura 84 px (76 px em ≤ 900 px). Fundo calcário; fio inferior `--fio`. Após 8 px de rolagem: `rgba(240,237,229,.88)` + `backdrop-filter: blur(12px)`.
- Logo `altamira-slate.svg`, sem mudança.
- Menu: Manrope 600 15 px, tinta. Sublinhado de 1 px em **petróleo**, animado no hover e fixo no item com `aria-current`.
- CTA: `.button-primary` (ver 7.2), com `min-height:46px` e `padding:10px 16px`.
- Menu mobile: painel de altura total abaixo do header, fundo `--abismo`. Links em Manrope 600 24 px calcário, com fio `--fio-claro`. Item atual com `signal-dot` em latão. CTA no fim em `.button-light`. As barras do botão de menu ficam em tinta. Com o menu aberto, o header fica com fundo abismo, logo `altamira-limestone.svg` e barras em calcário.

### 7.2 Botões
| Classe | Fundo | Texto | Hover / foco | Onde |
|---|---|---|---|---|
| `.button-primary` (renomeia `.button-dark`) | `--petroleo` | calcário | fundo `--abismo` | Fundo claro |
| `.button-light` | calcário | tinta | fundo `--papel` + `box-shadow: inset 0 -2px 0 var(--latao)` | Fundo escuro |
| `.text-link` | transparente | herda | fio inferior de 30% para 100% da cor atual; seta 3 px | Ações secundárias |

- `border-radius: var(--raio-s)`; `min-height: 52px`; `padding: 14px 24px`; Manrope 600 15 px.
- Remover `.button:hover{transform:translateY(-2px)}`. Só a seta se move.
- Foco: `outline: 2px solid var(--petroleo)` no claro; `var(--latao)` no escuro; `outline-offset: 3px`.

### 7.3 Cards de produto (home)
- Fundo `--papel`; `border: 0`; `border-top: 2px solid var(--fio)`; raio 4 px; padding `28px 24px 22px`.
- Nome do produto em Manrope 700 12 px, petróleo, 0,12em. H3 em Manrope 600 20 px tinta. Texto em texto-2 15 px.
- Hover / `:focus-within`: `border-top-color: var(--latao)` + sombra `0 24px 40px -32px rgba(17,34,44,.45)`. Sem deslocamento.
- "Saiba mais": ícone `+` em círculo de 26 px com fio `--fio`. No hover, fundo petróleo e `+` calcário; gira 45° quando aberto.
- Painel expandido: o rótulo "Reduz:" em texto-2 500, e o restante em tinta 600 (como hoje).

### 7.4 Simulação de custo (`#calculator`)
- Seção: `--petroleo`, fundo liso. Rótulo de seção em névoa com fio `--fio-claro`. H2 serif calcário; lead névoa.
- Rótulos dos campos em névoa 14 px 500 (6,09:1).
- Campos: fundo `--abismo-2`, fio `1px solid var(--fio-claro)`, raio 2 px, texto calcário 17 px `tabular-nums`. Foco: borda e `outline` em latão.
- Cartão de resultado: fundo `--abismo`, `border: 1px solid var(--fio-claro)` (necessário: abismo e petróleo têm só 1,75:1 entre si), raio 4 px, padding 28 px.
  - Rótulos em névoa 14 px.
  - "Horas liberadas por mês": número em calcário, Manrope 600 `clamp(32px,3.6vw,48px)`, `tabular-nums`.
  - "Valor das horas liberadas por mês": número em **latão** (6,31:1), mesmo tamanho, com fio latão de 2 px embaixo (`text-decoration: underline 2px; text-underline-offset: 10px`).
- Nota "Simulação ilustrativa…" em **névoa** 14 px (o cinza-azulado reprova sobre petróleo).

### 7.5 Mockups (`produtos.html`, `.mock`)
- Container: fundo `--papel`, `border:1px solid var(--fio)`, raio 4 px, sombra `0 26px 50px -38px rgba(17,34,44,.55)`.
- `.mock-top`: fundo `--abismo-2`, texto calcário 13 px 600; "Exemplo" em névoa 500. À esquerda, três pontos de 6 px em `rgba(240,237,229,.25)` (sugestão de janela, sem texto).
- `.mock-row` e `.mock-doc`: fundo `--calcario`, `border:1px solid var(--fio)`, raio 2 px, valores em `tabular-nums`.
- `.mock-row.flag`: fundo `--areia`, `box-shadow: inset 2px 0 0 var(--latao)`, valor em tinta 600.
- `.mock-arrow`: trocar o caractere `↓` pelo mesmo SVG de seta já usado no site, girado, em petróleo (é ícone, não texto).
- `.illustrative`: texto-2 13 px.

### 7.6 Rodapé
- Fundo `--abismo`, sem pontos. Padding `72px 5% 40px`.
- Linha 1: logo `altamira-limestone.svg` à esquerda (altura 34 px); navegação à direita, em Manrope 500 15 px névoa, com hover em calcário.
- Linha 2: fio `--fio-claro`; copyright **com o texto atual, sem mudança** ("© 2026 Altamira Brasil. Tecnologia para o backoffice do mercado financeiro."), em cinza-azulado 14 px (6,04:1), com um ponto latão de 4 px antes.
- Não criar frase de fechamento em serif: o texto do copyright não muda de lugar nem é duplicado.

### 7.7 Retratos (Time)
- Placeholder: fundo `--petroleo`, iniciais em serif calcário, raio 4 px. Sem pontos nem padrões.
- Quando entrarem fotos (`dist/assets/time/`): o mesmo tratamento das fotos de conteúdo (55% de saturação, no arquivo), recorte 4:5 com o rosto no terço superior e fundo neutro, para o conjunto ficar coerente.

### 7.8 Diálogo de privacidade
- Fundo calcário, texto tinta, raio 4 px, H2 em serif 32 px, eyebrow petróleo.
- `::backdrop`: `rgba(17,34,44,.72)`.
- Botão fechar: 44 × 44 px; foco em petróleo.

### 7.9 Rótulos de seção, eyebrows e listas
- `.section-label`: Manrope 600 12 px 0,12em; fio inferior animado (ver movimento); cor tinta no claro e névoa no escuro.
- `.signal-dot`: 6 px. Latão no escuro; petróleo no claro.
- `.item-list` e `.method-grid`: fios `--fio`; números em Manrope 600 `tabular-nums` petróleo.

---

## 8. Acessibilidade

### 8.1 Contrastes aprovados (WCAG 2.x, calculados)

| Texto | Fundo | Razão | Nível |
|---|---|---|---|
| Tinta `#1C2B33` | Calcário / Papel / Areia / Bruma | 12,44 / 13,26 / 11,16 / 11,20 | AAA |
| Texto-2 `#55656C` | Calcário / Papel | 5,18 / 5,52 | AA |
| Texto-2 | Areia / Bruma | 4,65 / 4,67 | AA (≥ 14 px) |
| Petróleo `#284B5D` | Calcário / Papel / Areia / Bruma | 7,96 / 8,48 / 7,14 / 7,17 | AAA |
| Calcário | Abismo / Abismo-2 / Petróleo | 13,93 / 11,58 / 7,96 | AAA |
| Névoa `#C9D3D3` | Abismo / Abismo-2 / Petróleo | 10,66 / 8,86 / 6,09 | AAA / AAA / AA |
| Cinza-azulado `#91A0A6` | Abismo / Abismo-2 | 6,04 / 5,02 | AA |
| Latão `#C29B5C` | Abismo / Abismo-2 | 6,31 / 5,25 | AA |
| Latão-escuro `#8A6528` | Calcário / Papel | 4,52 / 4,82 | AA (≥ 14 px) |

### 8.2 Pares proibidos para texto
Cinza-azulado sobre petróleo (3,45) ou sobre qualquer claro (≤ 2,31). Latão sobre petróleo (3,61; só gráfico ou texto ≥ 24 px). Latão sobre calcário (2,21) ou areia (1,98). Latão-escuro sobre areia (4,05).

### 8.3 Demais requisitos
- Elementos não textuais que carregam informação precisam de 3:1. A barra latão da `.flag` (1,98:1 sobre areia) é aceita só porque o estado também está escrito no texto. Nunca usar cor como único sinal.
- Foco visível em todos os interativos: petróleo no claro, latão no escuro (3,61:1 sobre petróleo, 6,31:1 sobre abismo), `outline-offset: 3px`.
- Manter: skip link, `aria-expanded` e `aria-controls`, `<dialog>` nativo, `aria-current`, `role="status"` na simulação, botão de pausa.
- H1 nunca é dividido em `span`s.
- Alvos de toque com pelo menos 44 × 44 px (menu, `+` dos cards, fechar diálogo).
- Zoom de 200% sem rolagem horizontal; testar 320 px de largura.
- Testar o H1 em serif a 42 px em 360 px de largura (`text-wrap: balance`).
- Validar com axe DevTools e Lighthouse (meta: Acessibilidade 100) em Chrome, Safari (macOS e iOS) e Firefox.

### 8.4 Orçamento de performance (home, primeira carga)
Fontes ≤ 90 KB no total; foto do hero ≤ 90 KB; página inteira ≤ 600 KB acima e logo abaixo da dobra; LCP < 2,5 s em 4G simulado.

---

## 9. O que NÃO fazer

- Não mudar, cortar ou acrescentar texto. Isso inclui não inventar ênfases em itálico, não criar slogans e não mudar rótulos.
- Não usar `#000`, `#0C1115` nem `#FFF`.
- Não usar latão em fundos, botões, títulos, texto corrido, logo, fotos ou menu, nem como texto em fundo claro.
- Não usar uma segunda cor de destaque. Nada de verde ou vermelho "de mercado".
- Não ter mais de três momentos escuros por página, nem mais de uma faixa de bruma.
- Não usar a serif abaixo de 24 px, em números, botões, menu, rótulos ou campos. Não usar itálico.
- Não criar animação contínua além dos pulsos: nada de brilho pulsante, letreiro, partículas, parallax, scroll-jacking, cursor customizado ou texto que se monta letra a letra.
- Não fazer header que some, card que sobe ou botão que pula.
- Não usar retícula, pontos decorativos fora do hero, texturas de fundo, gradientes coloridos, vidro fosco decorativo, ícones 3D ou ilustrações de "IA".
- Não usar fotos em cor saturada original nem fotos monocromáticas fora do hero.
- Não usar raios além de 2 px e 4 px.
- Não remover o botão de pausa, o skip link nem o suporte a `prefers-reduced-motion`.
- Não carregar fontes ou imagens de CDN externo: tudo auto-hospedado em `dist/assets/`.

---

## 10. Ordem de implementação

1. **Tokens e migração de cor** (`styles.css` + `theme-color` nos 4 HTML). Trocar superfícies conforme as tabelas da seção 4. Sozinha, esta etapa resolve a maior parte da queixa.
2. **Ritmo das páginas:** faixa de rotinas clara, bruma, CTA + rodapé contínuos, aberturas claras em Produtos e Time, zigue-zague de produtos e índice na abertura de Produtos.
3. **Fontes:** preparar os WOFF2 (3.3), `@font-face`, `preload` e hierarquia tipográfica. Remover os TTF.
4. **Imagens:** processar (6.2), `<picture>` com dimensões reais, remover retícula e filtros.
5. **Componentes:** botões, header e menu mobile, cards, simulação, mockups, rodapé, retratos e diálogo. Unificar raios.
6. **Movimento:** pulsos com cores de entrada e saída, anel estático, revelações em sequência, fios e linha do método, contagem com debounce, persistência da pausa e redução de movimento.
7. **Revisão:** contraste (axe, Lighthouse), teclado, leitor de tela (VoiceOver), 320 px e 200% de zoom, orçamento de performance. Teste com o dono em tela real, especialmente a faixa da simulação em `#284B5D` e a bruma.
8. **Segunda etapa:** substituir `trust.jpg` e depois `hero-city.jpg` por arquitetura modernista brasileira, com o mesmo tratamento.
