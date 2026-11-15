# Altamira Brasil: proposta de direção de design (redesign estético)

Autor: Direção de Design / UX. Data: 16 nov. 2026.
Escopo: estética apenas (layout, tipografia, ritmo, movimento, imagem, cor). Todo o texto atual é mantido. Implementação em HTML/CSS/JS puro, sem build, sobre os arquivos de `dist/`.

---

## 0. Resumo executivo

O site atual tem boa estrutura, bom texto e boa acessibilidade, mas a cor está mal distribuída: o quase-preto `#0C1115` ocupa metade das faixas da página, e o petróleo `#303F4A` ficou como cor de texto, sem superfície própria. Ao lado do preto, ele perde força (contraste entre os dois: 1,75:1, quase a mesma cor). As fotos em escala de cinza com retícula reforçam a sensação de preto e branco.

A direção proposta, **"Petróleo e calcário, com um fio de latão"**:

1. **O preto sai.** No lugar dele entra um petróleo profundo (`#0F2830`), da mesma família do petróleo da marca. As faixas escuras passam a ser "petróleo noturno", não preto.
2. **O petróleo ganha vida e superfície.** Um petróleo mais saturado (`#1F4D5A`) vira a cor de destaque estrutural: a faixa da simulação, a faixa de rotinas, o botão principal no fundo claro.
3. **O branco sai.** Calcário (`#F0EDE5`) continua como base, com papel (`#F7F4EE`) no lugar do branco puro e areia (`#E6E1D6`) no lugar do cinza `#E7E5DE`.
4. **Uma cor de destaque, usada pouco: latão** (`#C29B5C`). Funciona como sinal: pulsos do diagrama, pontos, fios de 1 px, o número-resultado da simulação. Nunca em fundos grandes nem em botões.
5. **Uma serifada nos títulos** (Newsreader, licença OFL) sobre a Manrope, que continua no corpo e na interface. A serifada traz o lado "old money"; a Manrope mantém o lado de tecnologia.

---

## 1. Pesquisa de mercado

Método: leitura das páginas iniciais públicas e extração de fontes e cores mais frequentes do HTML e CSS de cada site (em 16 nov. 2026), mais leitura qualitativa da estrutura. Os valores hex abaixo são os mais recorrentes no código e servem como indicação, não como guia de marca oficial. Nada foi copiado: marca, texto, código ou mídia.

### 1.1 Tecnologia para wealth management e family offices (internacional)

| Referência | O que observar | O que funciona para a Altamira |
|---|---|---|
| **Addepar**: https://addepar.com | Petróleo/verde profundo `#00494B` e `#082321` como cores principais, vinho `#762A2B` e amarelo `#F9C83A` como acentos, fundos quentes `#FCF9F7`/`#FAEDE3`. Ícones e números grandes, pouca foto. | A prova mais direta de que **um petróleo profundo pode substituir o preto** em uma marca líder de tecnologia para wealth. O fundo é quente, não branco. |
| **Masttro**: https://www.masttro.com | Serifada (Larken) nos títulos + grotesca (Roobert) no corpo. Marinho `#001427`, creme `#FAF9F7`/`#F3F2E6`, acentos ciano `#31F5EA` e laranja `#FF7B3C`. Foto de pessoas com dashboards. | O par **serifa display + sans no corpo** em software de family office. Creme no lugar do branco. O que evitar: dois acentos saturados (ciano e laranja) puxam para "startup". |
| **Asora**: https://www.asora.com | Roobert + serifada de apoio, cinzas frios (paleta Tailwind), azul `#4A7FFF`. Mockups de produto, comparativos "jeito convencional x jeito Asora". | Mockups de produto como imagem principal. O que evitar: paleta genérica de SaaS, sem identidade. |
| **Ridgeline**: https://www.ridgelineapps.com | IBM Plex Sans/Mono + serifada; marinho `#0A2241`, fundo `#E8ECED`, **acento verde-água `#55C0B3`** usado pontualmente. | Acento frio e único sobre base escura e sóbria; uso de fonte mono para dados. |
| **Canoe Intelligence**: https://canoeintelligence.com | Índigo `#293054` + verde-néon `#1BFFC3`. | Contraexemplo: o néon dá energia, mas foge do "old money". |
| **Clearwater Analytics**: https://clearwateranalytics.com | Poppins, marinho `#061A40`, azul vivo, rosa e roxo. | Contraexemplo: paleta de fintech de varejo, muitas cores de acento. |
| **Mercury** (fintech B2B): https://mercury.com | Tiempos (serifada) + Arcadia; quase-preto azulado `#272735`, muito espaço, movimento lento e preciso. | Referência de **serifa editorial em fintech** e de movimento contido. |

### 1.2 Private banks e gestoras tradicionais (internacional)

| Referência | O que observar | O que funciona |
|---|---|---|
| **Pictet**: https://www.pictet.com | Família própria Lardy Sans + Lardy Serif. Base cinza quente `#3D3A31` e `#F7F7F7`, petróleo `#4D727A`, vermelho `#D12A46` como acento raro. | Sistema serif/sans da mesma família; **acento quente usado com parcimônia** sobre base neutra quente. |
| **Lombard Odier**: https://www.lombardodier.com | Taupe `#928379`, cinzas quentes, títulos curtos em minúsculas com ponto final, vídeo-manifesto. | Neutros quentes em vez de preto e branco; tom editorial. |
| **Rothschild & Co**: https://www.rothschildandco.com | Bordô `#6F383E` e uma escala de cremes e rosados (`#FAF4F1`, `#F5ECDD`). | Muitos tons de creme dão profundidade sem cinza frio. |
| **Hamilton Lane**: https://www.hamiltonlane.com | Archivo + serifada condensada; marinho `#002D4B`, laranja-ferrugem `#C9501D` como acento. | Marinho/petróleo + acento terroso quente: a mesma lógica proposta aqui (petróleo + latão). |
| **BNY Pershing**: https://www.bnymellon.com/us/en/pershing.html | Akkurat (sans) + Publico (serifada), marinho `#00243D`. | Instituição grande que usa serif + sans. |

### 1.3 Brasil

| Referência | O que observar | O que funciona |
|---|---|---|
| **Kinea**: https://www.kinea.com.br | Albert Sans, marinho `#062143`, ciano `#39BAE5`, fundo `#F8F7F5`. | Fundo levemente quente; marinho como cor dominante em vez de preto. |
| **Legacy Capital**: https://www.legacycapital.com.br | Verde-musgo `#425C41`, quase-preto, areia `#E9E6DF`. | Gestora brasileira com cor de marca profunda e areia como base: sóbria e com cor. |
| **Pátria**: https://www.patria.com | Work Sans + grotesca display, marinhos `#002855`/`#0D0D38`. | Grotesca grande e limpa; marinho em vez de preto. |
| **SPX**: https://www.spxcapital.com.br | Azul `#004B99`/`#0B2745`, cinza `#EAE8E8`. | Contenção: pouca coisa na página. |
| **Warren**: https://warren.com.br | Geist/Inter, fundos rosados `#F7F3F2`, acentos terrosos (`#B23B51`, `#D3944E`, `#356D3E`). | Neutros quentes em fintech brasileira. |
| **Vinci**: https://www.vinci.com.br | Roxo `#5E057B` + vários acentos (azul, verde, laranja). | Contraexemplo: acentos demais. |

### 1.4 O que a pesquisa mostra

- **Ninguém de referência usa preto puro como cor de marca.** Os escuros são marinho, petróleo ou verde profundo (Addepar `#082321`, Masttro `#001427`, Ridgeline `#0A2241`, Kinea `#062143`). O preto lê como "tech genérico"; o escuro colorido lê como "instituição".
- **Fundos claros são quentes** (creme, areia, papel), não brancos. A Altamira já tem isso no calcário; falta tirar o branco puro dos detalhes (`.mock-row`, `.button-light:hover`).
- **O acento é um só e aparece pouco.** Quando há dois ou mais acentos saturados (Masttro, Clearwater, Vinci), a marca puxa para varejo ou startup.
- **Serif + sans é o padrão de alto padrão** (Pictet, Masttro, Mercury, BNY Pershing, Hamilton Lane). Fintechs de varejo usam só sans. Guias de mercado concordam com serifa só nos títulos e sans no corpo ([digidop, 2026](https://www.digidop.com/blog/2026-design-trends-for-finance-websites); [lollypop, 2026](https://lollypop.design/blog/2026/july/financial-services-website-design-guide/)), com a ressalva de que muitas dessas fontes são blogs de agência.
- **Movimento é lento e funcional**: números que contam, linhas que se desenham, revelações suaves. Nada de parallax forte ou elementos girando.

---

## 2. Diagnóstico do site atual

### 2.1 O que funciona (manter)

- **Conteúdo e arquitetura de informação.** Quatro páginas claras, uma conversão principal (`.booking-link`), FAQ objetivo.
- **O diagrama de fluxo do hero** (`index.html`, `.hero-flow`). Ideia própria, ligada à marca, explica o produto sem texto. É o melhor ativo visual do site.
- **A simulação de custo** (`#calculator`). Interativa, útil, privada. Deve virar o momento visual mais forte da home.
- **Sistema de fios e rótulos** (`.section-label`, `.item-list`, `.method-grid`). Hairlines de 1 px e rótulos em caixa-alta dão o tom de relatório financeiro. É a base do "old money".
- **Mockups ilustrativos** em `produtos.html` (`.mock`). Concretos, com dados fictícios sinalizados.
- **Acessibilidade.** Skip link, `aria-expanded`, `dialog` nativo, botão de pausa do movimento, `prefers-reduced-motion`, foco visível. Manter tudo.
- **Calcário como base.** Já é quente e diferenciado.

### 2.2 O que não funciona

1. **Preto demais, e preto no lugar errado.** Na home, 5 de 11 blocos são `#0C1115` ou `#141B20`: hero, `.routine-strip`, `.section-dark` (simulação), `.cta-image`, `.site-footer`. Em todas as páginas internas o `.page-hero` também é preto, e no Time os retratos (`.portrait`) também. O resultado é um site preto e calcário.
2. **O petróleo não tem superfície.** `#303F4A` só aparece como cor de texto, no logo e no `theme-color`. Contra o preto, o contraste é 1,75:1, então ele some. Isso explica a queixa do dono.
3. **Fotos em P&B com retícula** (`.media img { filter: grayscale(1) }` + `.media::after { background: var(--halftone) }`). A retícula de 5 px escurece as fotos, cria moiré em telas comuns e passa um ar de jornal impresso. As fotos não carregam a cor da marca.
4. **Nenhuma cor de destaque.** O `.signal-dot` usa `currentColor`, os pulsos do diagrama são calcário, os estados de alerta dos mockups (`.mock-row.flag`) são cinza. Não há nada que guie o olho.
5. **Tipografia de uma voz só.** Manrope 500 em todos os títulos. É limpa, mas parece SaaS genérico; falta autoridade editorial. Títulos grandes em Manrope 500 com tracking -0,04em ficam pesados nas páginas internas.
6. **Botão principal preto** (`.button-dark` no header). É o elemento mais repetido do site e reforça o preto.
7. **Ritmo repetitivo nas páginas internas.** `produtos`, `quem-somos` e `time` abrem com o mesmo bloco preto com pontos (`.page-hero`), e fecham com o mesmo CTA preto. Do meio da página em diante, tudo parece igual.
8. **Cinza-esverdeado no lugar de areia.** O `--tint: #E7E5DE` puxa para o cinza frio ao lado do calcário. Os mockups usam `#fff` e `#e1e3df` (branco e cinza frio).
9. **Detalhes técnicos de imagem.** Os `width`/`height` declarados no HTML não batem com os arquivos (ex.: `about.jpg` declarado 1800×771, real 1800×1200; `trust.jpg` declarado 1440×1800, real 1800×1200, paisagem recortada em 4:5; `cta-skyline.jpg` declarado 1800×1013, real 1800×1350). O hero usa uma foto de Pequim e o `trust.jpg` é de Xangai: para um site brasileiro de mercado financeiro, a arquitetura poderia ser lida como local.
10. **Fontes em TTF** (4 × ~96 KB). WOFF2 variável cortaria o peso para cerca de um terço.

---

## 3. Direção de design

### 3.1 Conceito

**"Instituição com pulso."** A base é de banco privado: calcário, petróleo profundo, fios finos, títulos em serifa, muito espaço. O que é "tecnologia" aparece no movimento e nos dados: pulsos que correm pelo diagrama, números que contam na simulação, mockups vivos. O latão é o fio que liga as duas coisas: o metal das placas de bronze de banco antigo, usado como sinal elétrico.

### 3.2 Paleta final

| Token | Nome | Hex | Papel |
|---|---|---|---|
| `--abismo` | Petróleo profundo | `#0F2830` | **Substitui o preto.** Hero, rodapé, CTA final, fundo de diálogo. |
| `--abismo-2` | Petróleo noite | `#163640` | **Substitui `#141B20`.** Campos e chips em fundo escuro, faixas secundárias. |
| `--petroleo` | Petróleo vivo | `#1F4D5A` | **A cor de marca com vida.** Faixa da simulação, faixa de rotinas, botão principal em fundo claro, sublinhado do menu, ícones ativos. (Saturação 49% contra 21% do original; mesma luminosidade.) |
| `--ardosia` | Ardósia da marca | `#303F4A` | **Mantida.** Logo (os SVGs não mudam), favicon. Não é mais usada em superfícies. |
| `--tinta` | Tinta | `#1C2B33` | Texto principal em fundo claro (substitui `--slate` e `--ink` como cor de texto). |
| `--musgo-cinza` | Texto secundário | `#55656C` | Texto secundário em fundo claro (substitui `--muted` `#5D6A71`, com contraste melhor). |
| `--calcario` | Calcário | `#F0EDE5` | **Mantido.** Fundo base e texto em fundo escuro. |
| `--papel` | Papel | `#F7F4EE` | **Substitui o branco.** Cards, mockups, linhas de tabela, hover do botão claro. |
| `--areia` | Areia | `#E6E1D6` | **Substitui `--tint` `#E7E5DE`.** Faixas alternadas em fundo claro. |
| `--nevoa` | Névoa | `#C9D3D3` | Texto secundário em fundo escuro (substitui `--on-dark` `#C9D0D2`, levemente mais esverdeado). |
| `--cinza-azulado` | Cinza-azulado | `#91A0A6` | **Mantido** só para decoração, nós do diagrama e texto pequeno sobre `--abismo`. Nunca como texto em fundo claro. |
| `--latao` | Latão (destaque) | `#C29B5C` | **Cor de destaque.** Ver regras abaixo. |
| `--latao-escuro` | Latão escuro | `#8A6528` | Versão do destaque para texto em fundo claro (uso raro). |

Fios: `--fio: rgba(28,43,51,.16)` em claro; `--fio-claro: rgba(240,237,229,.14)` em escuro; `--fio-latao: rgba(194,155,92,.55)`.

#### Contraste WCAG (calculado)

| Texto | Fundo | Razão | Resultado |
|---|---|---|---|
| Tinta `#1C2B33` | Calcário `#F0EDE5` | 12,44 | AAA |
| Tinta | Papel `#F7F4EE` | 13,26 | AAA |
| Tinta | Areia `#E6E1D6` | 11,16 | AAA |
| Petróleo `#1F4D5A` | Calcário | 7,92 | AAA (links e títulos em petróleo podem) |
| Texto secundário `#55656C` | Calcário | 5,18 | AA |
| Texto secundário | Papel | 5,52 | AA |
| Texto secundário | Areia | 4,65 | AA (no limite: não usar abaixo de 14 px) |
| Calcário | Petróleo profundo `#0F2830` | 13,14 | AAA |
| Calcário | Petróleo vivo `#1F4D5A` | 7,92 | AAA |
| Calcário | Petróleo noite `#163640` | 10,97 | AAA |
| Névoa `#C9D3D3` | Petróleo profundo | 10,06 | AAA |
| Névoa | Petróleo vivo | 6,06 | AA |
| Cinza-azulado `#91A0A6` | Petróleo profundo | 5,70 | AA |
| Cinza-azulado | Petróleo vivo | 3,43 | **Reprovado** para texto normal. Usar névoa. |
| Latão `#C29B5C` | Petróleo profundo | 5,95 | AA |
| Latão | Petróleo noite | 4,97 | AA |
| Latão | Petróleo vivo | 3,59 | Só texto grande (≥ 24 px, ou ≥ 18,66 px em negrito) e elementos gráficos |
| Latão | Calcário | 2,21 | **Reprovado** para texto. Só traço e ponto decorativo. |
| Latão escuro `#8A6528` | Calcário | 4,52 | AA (texto ≥ 14 px) |
| Petróleo profundo | Latão (texto escuro sobre latão) | 5,95 | AA |
| *Referência: ardósia original sobre o preto atual* | | *1,75* | *Explica o "petróleo apagado".* |

Elementos gráficos não textuais (ícones, fios de foco) precisam de 3:1 (WCAG 1.4.11): latão sobre petróleo profundo e petróleo noite passa; latão sobre calcário não passa, então nunca usar latão como único indicador de estado em fundo claro.

#### Regras do latão (cor de destaque)

**Onde aparece:**
- Pulsos animados do diagrama do hero (`.flow-pulses`) e o anel de brilho do núcleo.
- `.signal-dot` (os pontos dos eyebrows e da lista "Por que a Altamira").
- O fio de 1 px que se desenha sob o rótulo de seção ativo (`.section-label`), só nas faixas escuras.
- O valor em reais da simulação (`#calc-money`): um sublinhado de 2 px em latão sob o número, e o número em latão quando o fundo for petróleo profundo.
- Numeração dos passos do método (`01`–`04`): um traço curto de 24 px em latão acima de cada número.
- Hover dos cards de produto: o fio superior do card passa de `--fio` para latão.
- Estado "exige atenção" dos mockups (`.mock-row.flag`): barra lateral de 2 px em latão + texto em tinta (o latão nunca é o único sinal; o texto já diz "Divergência", "Aguarda aprovação").
- Anel de foco (`:focus-visible`) **somente em fundo escuro**.

**Onde não aparece:**
- Fundo de botão, fundo de seção, fundo de card. Nenhuma área maior que um ponto ou um fio.
- Texto corrido ou títulos inteiros.
- Logo. A marca continua ardósia/calcário.
- Texto em fundo claro (exceto `--latao-escuro`, e mesmo assim só em um rótulo pequeno por tela, se necessário).
- Mais de dois pontos de latão visíveis ao mesmo tempo em uma mesma tela (regra prática: se ao rolar você vê três, tire um).

**Por que latão e não outro acento.** Testamos mentalmente quatro alternativas da pesquisa:
- Vinho/bordô (Addepar, Rothschild): elegante, mas em backoffice financeiro vermelho lê como erro, perda, divergência. Conflita com os mockups.
- Verde-água/ciano (Ridgeline, Kinea, Masttro): fica próximo demais do petróleo; não destaca, só satura.
- Laranja/ferrugem (Hamilton Lane, Masttro): energia boa, mas mais "startup" e grita sobre calcário.
- Latão: é o complementar quente do petróleo (matiz 37° contra 193°), dá vida por contraste de temperatura e não por saturação, e tem associação direta com o mundo de private banking (placas, ferragens, papelaria). Fica sóbrio porque é dessaturado (46%).

#### Bloco de tokens para `styles.css`

```css
:root{
  --abismo:#0F2830; --abismo-2:#163640; --petroleo:#1F4D5A; --ardosia:#303F4A;
  --tinta:#1C2B33; --texto-2:#55656C;
  --calcario:#F0EDE5; --papel:#F7F4EE; --areia:#E6E1D6;
  --nevoa:#C9D3D3; --cinza-azulado:#91A0A6;
  --latao:#C29B5C; --latao-escuro:#8A6528;
  --fio:rgba(28,43,51,.16); --fio-claro:rgba(240,237,229,.14); --fio-latao:rgba(194,155,92,.55);
  --ease:cubic-bezier(.2,.7,.2,1); --ease-out:cubic-bezier(.16,1,.3,1);
  --dur-1:.2s; --dur-2:.45s; --dur-3:.8s;
}
```
Migração: `--black`→`--abismo`, `--black-2`→`--abismo-2`, `--slate` (como texto)→`--tinta`, `--ink`→`--tinta`, `--muted`→`--texto-2`, `--tint`→`--areia`, `--paper`→`--papel`, `--on-dark`→`--nevoa`, todos os `#fff`→`--papel`. Atualizar `<meta name="theme-color">` para `#0F2830`.

### 3.3 Tipografia

**Recomendação: combinar Manrope com uma serifada nos títulos. A serifada é a Newsreader.**

- **Por que combinar.** A Manrope sozinha é limpa, mas é a mesma voz de milhares de SaaS. A pesquisa mostra que as marcas de alto padrão do setor (Pictet, Masttro, Mercury, BNY Pershing, Hamilton Lane) usam serifa nos títulos e sans no corpo. A serifa traz o "old money" sem precisar de ornamento; a Manrope mantém a precisão de tecnologia em interface, números e rótulos.
- **Por que Newsreader.** Licença SIL OFL 1.1 (auto-hospedável, uso comercial livre). Desenhada para leitura em tela (Production Type, para Google Fonts), com eixo óptico (`opsz` 6–72): em 64 px ela fica fina e elegante; em 24 px, robusta. Tem itálico verdadeiro, pesos de 200 a 800 e acentuação completa para português. É contemporânea sem ser excêntrica.
- **Alternativas descartadas.** Fraunces (personalidade forte demais, "wonky"), Cormorant (fina demais, fica frágil em tela e lê como moda), EB Garamond (literária, sem eixo óptico, fica antiga), Instrument Serif (só um peso), Source Serif 4 (ótima, segunda opção, mas mais neutra e menos "editorial"; boa substituta se a Newsreader não agradar).

**Hierarquia**

| Uso | Fonte | Tamanho | Peso | Entrelinha | Tracking |
|---|---|---|---|---|---|
| H1 hero | Newsreader (opsz 72) | `clamp(42px, 5.4vw, 80px)` | 400 | 1,04 | -0,02em |
| H1 páginas internas | Newsreader | `clamp(40px, 5vw, 72px)` | 400 | 1,06 | -0,02em |
| H2 | Newsreader | `clamp(32px, 3.6vw, 52px)` | 400 | 1,1 | -0,015em |
| Ênfase em H1/H2 (opcional, 1 por página no máx.) | Newsreader itálico | idem | 400 | | |
| Pullquote (`quem-somos`) | Newsreader itálico | `clamp(26px, 2.8vw, 36px)` | 400 | 1,3 | -0,01em |
| Resultado da simulação | Newsreader (lining, tabular) | `clamp(36px, 4vw, 56px)` | 400 | 1 | -0,02em |
| Números do método (`01`–`04`) | Newsreader | 40 px | 300 | 1 | 0 |
| H3, nomes de produto, UI, botões, menu | Manrope | 18–20 px | 600 | 1,3 | -0,01em |
| Corpo, lead | Manrope | 16–18 px | 400 | 1,65–1,7 | 0 |
| Eyebrows e rótulos de seção | Manrope | 12 px | 600 | 1,5 | 0,14em, caixa-alta |
| Campos e valores de mockup | Manrope com `font-variant-numeric: tabular-nums` | 14–17 px | 500 | | |

Regras: serifada nunca abaixo de 22 px, nunca em botão, menu ou rótulo. Nomes de produto (ALTCLEAN etc.) continuam em Manrope 700 caixa-alta: são marca de produto, não título editorial.

**Arquivos e carregamento**
- Baixar Newsreader variável (romano e itálico) em WOFF2, subconjunto latin + latin-ext (fontes: repositório oficial do Google Fonts ou pacote `@fontsource-variable/newsreader`; guardar o `OFL.txt` em `dist/assets/` como já é feito com a Manrope).
- Converter a Manrope para um único WOFF2 variável (peso 400–700). Hoje são 4 TTF de ~96 KB.
- Pré-carregar só a Newsreader romana (usada no H1 acima da dobra) e a Manrope. `font-display: swap`. Definir fallback métrico (`size-adjust`) com Georgia para reduzir salto de layout.

### 3.4 Layout e ritmo, página por página

Grid: 12 colunas, margem lateral de 5% (desktop) e 6% (mobile) como hoje, largura máxima de conteúdo de 1320 px. Espaçamento vertical de seção: 120 px desktop, 80 px mobile (hoje 104/72; mais respiro = mais caro).

Regra de ritmo: **no máximo uma faixa escura a cada três blocos**, e duas faixas escuras nunca encostadas. Escuros alternam entre `--abismo` e `--petroleo` para que o petróleo vivo apareça como cor, não como mais um escuro.

#### Início (`index.html`)

| # | Bloco | Fundo | Mudança |
|---|---|---|---|
| 1 | Hero | `--abismo` com um brilho radial de `--petroleo` atrás do diagrama (gradiente a 60% de opacidade) | H1 em Newsreader. Foto do hero com tratamento duotone (ver 3.6) a 22% de opacidade. Pontos de fundo mantidos, mais discretos. Pulsos do diagrama em latão; chips de entrada em `--abismo-2`; chips de saída em calcário; núcleo com anel de latão pulsando lentamente. |
| 2 | Faixa de rotinas | `--petroleo` | Sai do preto. Texto em névoa, separadores em latão a 60%. Vira um letreiro lento contínuo (ver movimento). É a primeira aparição do petróleo vivo, logo abaixo do hero: o contraste abismo → petróleo é o que tira a sensação de P&B. |
| 3 | O custo invisível | `--calcario` | Foto duotone. Números `01`–`03` em Newsreader. Os pontos de canto (`.dots-corner`) ficam em tinta a 6%. |
| 4 | A solução (produtos) | `--areia` | Cards em `--papel`, fio superior de 2 px que vira latão no hover, nome do produto em petróleo. Grid de 4 colunas mantida; em ≤ 1240 px, 2. |
| 5 | A conta (simulação) | `--petroleo` | **O bloco mais vivo do site.** Ver componente. |
| 6 | Nosso compromisso (método) | `--calcario` | Uma linha horizontal liga os quatro passos e se desenha ao entrar na tela. Números em Newsreader 300, com traço de latão acima. |
| 7 | Por que a Altamira | `--areia` | Pontos em latão. Foto duotone. |
| 8 | Perguntas frequentes | `--calcario` | Título em Newsreader. O `+` vira um ícone de linha fina que gira; resposta abre com altura animada. |
| 9 | CTA final | Foto duotone + gradiente de `--abismo` (90%) para `--petroleo` (75%) | H2 em Newsreader grande. Botão calcário. |
| 10 | Rodapé | `--abismo` | Ver componente. |

Escuros: 1 (abismo), 2 (petróleo), 5 (petróleo), 9 (abismo/petróleo), 10 (abismo). Entre 2 e 5 há três blocos claros; entre 5 e 9, três. A faixa 2 é fina (70 px), então hero + faixa leem como uma única abertura.

#### Produtos (`produtos.html`)

- **Abertura:** deixa de ser o bloco preto genérico. Fundo `--calcario`, H1 em Newsreader na tinta, ocupando 8 colunas; à direita, um índice dos 4 produtos (ALTCLEAN, ALT1, ALTHARNESS, ALTCREW) como links-âncora com fio e número, que funciona como sumário. Um fio de latão de 48 px acima do eyebrow.
- **Produtos:** alternar `--calcario` e `--areia` (já é assim, com `nth-of-type`). Texto em 5 colunas, mockup em 6, alternando o lado a cada produto (zigue-zague) para dar movimento à leitura.
- **Índice fixo lateral (desktop ≥ 1100 px):** uma navegação discreta à esquerda com os 4 nomes; o produto atual ganha um ponto de latão. Opcional; ajuda numa página longa.
- **Mockups:** fundo papel, linhas em calcário claro com fio, cabeçalho do mock em `--abismo-2` com texto calcário (vira uma "janela de sistema"). Linha `.flag` com barra de latão. As linhas entram em sequência (ver movimento).
- **CTA:** `--petroleo` (não abismo), para variar em relação à home.

#### Quem somos (`quem-somos.html`)

- **Abertura:** `--abismo` (aqui faz sentido manter escuro, porque a foto sobrepõe). H1 em Newsreader. A foto larga (`.media-band`) entra sobreposta, com duotone.
- **História:** coluna do título em Newsreader, corpo em Manrope 18 px. Pullquote em Newsreader itálico com um fio vertical de latão de 2 px (substitui o fio preto).
- **Como trabalhamos:** `--areia`, três colunas com número pequeno em Newsreader.
- **CTA:** `--petroleo`.

#### Time (`time.html`)

- **Abertura:** `--calcario` (clara, para variar), H1 em Newsreader.
- **Retratos:** enquanto não há fotos, o placeholder sai do preto e vira `--petroleo` com as iniciais em Newsreader calcário e um padrão sutil de linhas do diagrama da marca (não pontos). Quando entrarem fotos, aplicar o mesmo duotone das demais imagens, para o time parecer um conjunto.
- **Sócios:** cartões maiores (5:4), equipe em 3 colunas como hoje.
- **CTA:** `--abismo`.

### 3.5 Movimento

Princípio: **o movimento mostra processo, não decoração.** Os dados entram, são conferidos, saem organizados. Tudo lento, com desaceleração suave, sem molas nem saltos.

| Elemento | O que acontece | Duração / curva | Gatilho |
|---|---|---|---|
| Pulsos do diagrama | Já existem; passam a ser latão, com um leve rastro (dash 6/94 com `stroke-opacity` decrescente) | 5,6 s linear, contínuo | Carregamento; pausável pelo botão |
| Núcleo do diagrama | Anel de latão a 0 → 25% de opacidade, expandindo de 12 para 28 px | 3,2 s `ease-in-out`, loop | Contínuo; pausável |
| Chips de saída do diagrama | Entram da direita, um por vez, depois dos pulsos chegarem | 0,6 s `--ease-out`, atraso 0,15 s entre eles | Uma vez, no carregamento |
| H1 do hero | Linhas sobem 12 px e aparecem (texto dividido por linha via `<span>` gerado em JS) | 0,8 s `--ease-out`, 80 ms entre linhas | Uma vez |
| Faixa de rotinas | Letreiro horizontal contínuo (lista duplicada em JS, `aria-hidden` na cópia) | 40 s linear por ciclo; pausa no hover e no foco | Contínuo; pausável |
| Revelação de blocos (`.reveal`) | Sobe 16 px e aparece; filhos de grids em sequência | 0,8 s `--ease-out`, 70 ms entre filhos | `IntersectionObserver`, uma vez |
| Fio do rótulo de seção | O fio inferior do `.section-label` cresce da esquerda para a direita | 1,0 s `--ease-out` | Ao entrar na tela |
| Linha do método | Linha que liga 01–04 se desenha; cada número acende ao ser alcançado | 1,4 s total | Ao entrar na tela |
| Simulação | Valores contam do valor anterior para o novo (interpolação) | 0,45 s `--ease-out`, `requestAnimationFrame` | A cada mudança de campo |
| Mockups de produto | Linhas entram em sequência; a linha `.flag` ganha a barra de latão por último | 0,5 s cada, 90 ms entre linhas | Ao entrar na tela |
| Cards de produto | Fio superior vira latão; card sobe 2 px; seta do link anda 3 px | 0,25 s | Hover/foco |
| Botões | Fundo muda de cor; seta diagonal desliza 2 px para cima e para a direita (sem `translateY` no botão todo) | 0,2 s | Hover/foco |
| Header | Ganha fundo calcário translúcido + desfoque após 8 px de rolagem (já existe); some ao rolar para baixo e volta ao rolar para cima | 0,3 s | Rolagem |
| FAQ | Altura anima com `interpolate-size: allow-keywords` onde houver suporte (fallback: abre direto) | 0,35 s | Clique |

**Respeito a `prefers-reduced-motion` e ao botão de pausa:**
- Com redução de movimento: nenhuma animação contínua (pulsos, anel, letreiro), nenhuma revelação, nenhum texto dividido. Os pulsos dão lugar às linhas estáticas com os nós em latão. O letreiro vira a lista estática atual com rolagem horizontal. A contagem da simulação mostra o valor final direto. Hovers trocam cor sem deslocamento.
- O botão "Pausar movimento" do hero continua e passa a controlar **todas** as animações contínuas do site (pulsos, anel, letreiro), não só os pulsos. Guardar a escolha em `localStorage` (com `try/catch`) para valer nas outras páginas. Atende WCAG 2.2.2 (pausar, parar, ocultar), já que o letreiro dura mais de 5 s.
- Nada pisca mais de 3 vezes por segundo.
- Animar só `transform` e `opacity` (e `stroke-dashoffset` no SVG). Nada de animar `width`, `top` ou sombras grandes.

### 3.6 Imagens

**Decisão: manter as fotos por enquanto, trocar o tratamento, e substituir duas delas numa segunda etapa.**

**Tratamento novo: duotone petróleo/calcário, sem retícula.**
- Remover o `.media::after` com `--halftone`. É ele que suja e escurece.
- Duotone em CSS puro, sem reprocessar arquivos:

```css
.media{background:var(--petroleo)}
.media img{filter:grayscale(1) contrast(1.1) brightness(1.05);mix-blend-mode:luminosity;opacity:.9}
.media::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(15,40,48,0) 40%,rgba(15,40,48,.35) 100%)}
```
  O `luminosity` sobre o fundo petróleo dá sombras em petróleo e luzes em tom claro. Testar também `multiply` com fundo `--calcario` + `::before` petróleo em `screen` para um duotone mais limpo. Alternativa mais robusta: gerar as versões duotone uma vez (ImageMagick) e servir como JPEG/WebP; elimina diferenças entre navegadores.
- O latão nunca entra nas fotos: nada de tingir imagem com a cor de destaque.
- **Corrigir `width`/`height`** do HTML para as dimensões reais (ver diagnóstico) e servir WebP/AVIF com `<picture>`, mantendo JPEG como fallback.
- Para hero e CTA, gerar versões de 1200 px para mobile (`srcset`).

**Troca sugerida (segunda etapa, sem urgência):**
- `hero-city.jpg` (Pequim) e `trust.jpg` (Xangai) por **arquitetura modernista brasileira**: concreto, brise-soleil, fachadas da Paulista ou da Faria Lima, pilotis, sombras geométricas. É o "old money brasileiro" por excelência: sóbrio, local e reconhecível para o público. Buscar no Unsplash/Pexels com licença livre, registrar em `CREDITS.txt`. Evitar cartões-postais (Ponte Estaiada, MASP frontal) e fotos de pessoas genéricas sorrindo para telas.
- `backoffice.jpg` funciona; manter.
- Nunca usar banco de imagens com pessoas apertando a mão, gráficos de bolsa subindo, moedas, cofres ou "IA" com cérebro azul.

### 3.7 Componentes-chave

#### Header
- Altura 84 px (76 px no mobile). Fundo calcário; após rolagem, calcário a 88% + desfoque (já existe).
- Logo `altamira-slate.svg` (ardósia, mantido).
- Menu em Manrope 600 15 px, tinta. Sublinhado animado em **petróleo** (não latão: o menu é estrutura, não sinal). Página atual: sublinhado fixo + um ponto de latão de 4 px à esquerda do item.
- Botão "Agendar diagnóstico" vira `.button-primary` em petróleo (ver botões).
- Comportamento: some ao rolar para baixo depois de 400 px; volta ao rolar para cima.
- Menu mobile: painel de altura total em `--abismo`, links em Newsreader 32 px calcário, entrada em sequência; o CTA no fim em botão calcário.

#### Botões
| Classe | Fundo | Texto | Hover | Uso |
|---|---|---|---|---|
| `.button-primary` (substitui `.button-dark`) | `--petroleo` | calcário | `--abismo` | Em fundo claro |
| `.button-light` | calcário | tinta | `--papel` + fio de 1 px latão na base (`box-shadow: inset 0 -2px 0 var(--latao)`) | Em fundo escuro |
| `.text-link` | transparente | herda | fio inferior passa de 30% para 100% da cor | Ações secundárias |

- Raio 2 px (mais quadrado = mais institucional; hoje 3 px). Altura mínima 52 px; padding 14 × 24 px.
- Seta diagonal (SVG atual) mantida; no hover, desliza 2 px para cima e para a direita.
- Remover `transform: translateY(-2px)` do botão inteiro: botão que pula é "startup".
- Foco: anel de 2 px em petróleo em fundo claro, em latão em fundo escuro, `outline-offset: 3px`.

#### Cards de produto (home)
- Fundo `--papel`, sem borda lateral; só um fio de 2 px no topo (`--fio`) e raio 4 px.
- Nome do produto em Manrope 700 12 px, petróleo, tracking 0,12em. H3 em Manrope 600 (não serifa: é UI).
- Hover/foco dentro: fio superior vira latão, card sobe 2 px, sombra muito suave (`0 24px 40px -32px rgba(15,40,48,.45)`).
- "Saiba mais": ícone `+` em círculo de 26 px; no hover, fundo petróleo (hoje preto).
- Painel expandido: o "Reduz:" ganha um ponto de latão antes.

#### Simulação de custo (`#calculator`)
- Fundo da seção: `--petroleo`, com uma textura muito sutil de linhas horizontais (como papel de razão contábil) a 4% de calcário.
- Título em Newsreader calcário; lead em névoa.
- Campos: fundo `--abismo-2`, fio `--fio-claro`, texto calcário, rótulo em névoa (6,06:1 sobre petróleo). Foco: fio latão.
- Resultado: cartão em `--abismo` (não calcário), com os dois números em Newsreader 56 px. "Horas liberadas" em calcário; **"Valor das horas liberadas" em latão** (5,95:1 sobre abismo). Um fio de latão de 2 px sob o valor. É o único lugar do site onde o latão é texto grande, e é o número que mais importa.
- Números contam ao mudar (ver movimento); `aria-live` continua no `role="status"` e anuncia só o valor final (atualizar o texto do DOM no fim da animação; durante a animação, usar um `<span aria-hidden>` visual).
- Nota "Simulação ilustrativa…" em cinza-azulado não passa sobre petróleo (3,43): usar névoa.

#### Mockups (`produtos.html`)
- Cabeçalho em `--abismo-2` com três pontos discretos à esquerda (sugestão de janela) e "Exemplo" em névoa.
- Linhas em `--papel` com fio `--fio`; valores em `tabular-nums`.
- `.flag`: fundo `--areia`, barra esquerda de 2 px em latão, valor em tinta 600.

#### Rodapé
- Fundo `--abismo`, sem os pontos.
- Linha superior: logo calcário à esquerda; à direita, uma frase de fechamento em Newsreader 28 px ("Tecnologia para o backoffice do mercado financeiro." já existe no copyright; pode subir de posição, sem mudar o texto).
- Meio: navegação em Manrope 15 px névoa; hover calcário.
- Base: fio `--fio-claro`, copyright em cinza-azulado 14 px (5,70:1 sobre abismo).
- Um único detalhe em latão: o ponto de 4 px antes do copyright, ecoando o `signal-dot`.

#### Diálogo de privacidade
- Fundo calcário, título em Newsreader, backdrop `rgba(15,40,48,.72)` (abismo, não preto).

---

## 4. Riscos e o que NÃO fazer

### Riscos
1. **Latão virar dourado de "luxo barato".** Mitigação: só em pontos e fios, nunca em área; tom dessaturado (`#C29B5C`), nunca gradiente metálico, nunca brilho.
2. **Petróleo saturado demais em grandes áreas.** `#1F4D5A` em duas faixas grandes (rotinas e simulação) pode cansar. Mitigação: o hero, o CTA e o rodapé ficam em `--abismo`; testar a faixa da simulação em tela real e, se pesar, escurecer para `#1B4450`.
3. **Contraste da cor nova reprovado em textos pequenos.** O cinza-azulado e o latão reprovam em certos fundos (tabela 3.2). Mitigação: revisar todo texto secundário em fundo petróleo vivo para névoa; usar a tabela como checklist.
4. **Peso das fontes.** Adicionar uma serifada aumenta o download. Mitigação: WOFF2 variável com subconjunto, migração da Manrope para WOFF2 (o total final fica menor que os 385 KB de TTF de hoje).
5. **Duotone por `mix-blend-mode` variar entre navegadores.** Mitigação: testar Safari/Chrome/Firefox; se houver diferença, gerar arquivos duotone prontos.
6. **Logo ardósia ao lado do petróleo vivo.** São tons próximos com saturações diferentes; podem parecer "erro". Mitigação: o logo só aparece sobre calcário (header) ou em calcário sobre abismo (rodapé), nunca ardósia sobre petróleo. Considerar, numa revisão de marca futura, atualizar o logo para o petróleo novo.
7. **Animação demais vira tech-demo.** Mitigação: só três coisas contínuas no site inteiro (pulsos, anel, letreiro), todas pausáveis.
8. **Divisão do H1 por linhas em JS** quebrar leitores de tela. Mitigação: manter o texto original no H1 e animar `span`s com `aria-hidden`, ou animar o bloco inteiro.

### O que NÃO fazer
- Não voltar ao preto `#0C1115` em nenhuma superfície.
- Não usar branco puro `#FFFFFF` em nada.
- Não usar latão em botão, fundo, título inteiro ou texto em fundo claro.
- Não usar mais de uma cor de destaque. Nada de verde/vermelho "de mercado", exceto se um mockup precisar de estado positivo/negativo, e aí em tons dessaturados e sempre com texto.
- Não usar gradientes coloridos, vidro fosco decorativo, sombras grandes, bordas arredondadas acima de 6 px, ícones 3D ou ilustrações de "IA".
- Não usar parallax pesado, scroll-jacking, cursor customizado, partículas, ou animação ao passar o mouse sobre texto.
- Não usar serifa em botão, menu, rótulo, campo de formulário ou texto abaixo de 22 px.
- Não mudar o texto. Se um título quebrar mal na serifada, ajustar largura máxima, não palavras.
- Não colocar a foto em cor original (a foto colorida mais o latão mais o petróleo viram muita informação).
- Não remover o botão de pausa, o skip link nem o suporte a `prefers-reduced-motion`.

---

## 5. Ordem de implementação sugerida

1. Tokens de cor e migração de variáveis em `styles.css` (sem mexer em layout). Isso sozinho resolve 60% da queixa.
2. Fontes (Newsreader + Manrope WOFF2) e hierarquia tipográfica.
3. Tratamento de imagem (remover retícula, duotone, corrigir dimensões).
4. Componentes: botões, header, cards, simulação, rodapé.
5. Ritmo das páginas internas (aberturas claras em Produtos e Time, CTAs alternados).
6. Movimento (pulsos em latão, letreiro, contagem, fios que se desenham) e pausa global.
7. Revisão de contraste com ferramenta (axe ou Lighthouse) e teste em Safari iOS, Chrome Android e desktop.
8. Segunda etapa: troca das fotos de Pequim e Xangai por arquitetura brasileira.

---

## Fontes consultadas

- Addepar: https://addepar.com
- Masttro: https://www.masttro.com
- Asora: https://www.asora.com
- Ridgeline: https://www.ridgelineapps.com
- Canoe Intelligence: https://canoeintelligence.com
- Clearwater Analytics: https://clearwateranalytics.com
- Mercury: https://mercury.com
- Pictet: https://www.pictet.com
- Lombard Odier: https://www.lombardodier.com
- Rothschild & Co: https://www.rothschildandco.com
- Hamilton Lane: https://www.hamiltonlane.com
- BNY Pershing: https://www.bnymellon.com/us/en/pershing.html
- Kinea: https://www.kinea.com.br
- Legacy Capital: https://www.legacycapital.com.br
- Pátria: https://www.patria.com
- SPX Capital: https://www.spxcapital.com.br
- Warren: https://warren.com.br
- Vinci Partners: https://www.vinci.com.br
- Tendências de design para sites de finanças, 2026: https://www.digidop.com/blog/2026-design-trends-for-finance-websites
- Guia de design de sites de serviços financeiros, 2026: https://lollypop.design/blog/2026/july/financial-services-website-design-guide/
- Newsreader (Production Type, SIL OFL 1.1): https://fonts.google.com/specimen/Newsreader
- WCAG 2.2, critérios 1.4.3, 1.4.11 e 2.2.2: https://www.w3.org/TR/WCAG22/
