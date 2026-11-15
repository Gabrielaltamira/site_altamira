# Altamira Brasil: direção final do redesign (sobrepõe o 03-consenso)

Data: 16 nov. 2026. Decisões do dono depois do consenso:
- O latão/dourado saiu. Ficou tradicional demais.
- A cor protagonista é o **azul elétrico** (opção D), com um toque de violeta.
- A paleta não fica presa em 3 cores: é uma **família** de tons que conversam entre si. Cada seção usa um tom da família, e o conjunto conta uma história.
- Referência de lógica: maravi.com.br. Fotos tingidas nas cores da marca, cada seção com um tom da mesma família, título "tech" com texto serifado, fios finos como grafismo. A Altamira deve ser **menos chamativa** que a Maravi: mesma lógica, saturação contida, mais respiro. Não copie marca, texto, layout nem imagem dela.
- Precisa parecer **empresa de tecnologia para o mercado financeiro**: profissional, elegante, dinâmica, e nada com cara de "feito por IA".

Regras que continuam valendo do `03-consenso.md`:
- todo o texto intacto;
- HTML/CSS/JS puro em `dist/`, sem build;
- contraste WCAG AA em todo texto;
- `prefers-reduced-motion`;
- raios de 2 e 4 px;
- botão de pausa;
- debounce na simulação;
- fotos processadas no arquivo;
- lista do que NÃO fazer.

Tudo o que contradiz este arquivo (latão, Newsreader em H1/H2, tokens de cor) foi substituído pelas regras abaixo.

---

## 1. A família de cores

Todas as cores derivam de dois polos, o **petróleo da marca** e o **azul elétrico**. Entre eles há uma ponte de índigo. O dinamismo vem da passagem petróleo → índigo → íris; a elegância vem da base calcário e do pouco uso das cores vivas.

| Token | Hex | Papel |
|---|---|---|
| `--abismo` | `#0E1A24` | Escuro principal. Substitui o preto: hero, CTA, rodapé. |
| `--petroleo` | `#284B5D` | Petróleo da marca, mais vivo. Superfícies e linhas. |
| `--indigo` | `#1B2150` | Ponte entre o petróleo e o azul. Fundo da seção de método e da simulação, e fim dos gradientes. |
| `--iris` | `#7B91FF` | Azul elétrico, a cor protagonista. Botão principal (texto `#0E1830` por cima, 6,15:1), números-chave, fios ativos e pulsos. Em fundo escuro: abismo 5,69:1, índigo (confira). |
| `--violeta` | `#A38BFF` | Toque de violeta. Fim de gradientes, segundo tom dos gráficos e um detalhe por seção. Nunca em texto corrido. |
| `--iris-escuro` | `#3F51C4` | Íris para texto e links em fundo claro (5,64:1 sobre calcário). |
| `--calcario` | `#F0EDE5` | Base clara da marca. |
| `--papel` | `#F7F4EE` | Cartões e superfícies claras. |
| `--lavanda` | `#E8EAF8` | Claro com cor, no máximo uma faixa por página (tinta 12,17:1; secundário 5,07:1). |
| `--tinta` | `#1C2B33` | Texto no claro. |
| `--secundario` | `#55656C` | Texto secundário no claro. |
| `--nevoa` | `#C9D3D3` | Texto secundário no escuro. |
| `--ardosia` | `#303F4A` | Só no logo e no favicon. |

**Gradientes:** só entre vizinhos da família. As combinações permitidas são abismo → índigo, petróleo → índigo e índigo → íris, este último apenas em fios e brilhos. Gradientes lineares longos, suaves, com ângulo de 120 a 160°. Proibido: arco-íris, gradiente atrás de texto pequeno e gradiente em botão.

**Regra de dose:** cor viva (íris ou violeta) em no máximo cerca de 10% da área de qualquer tela. O resto é calcário, abismo, petróleo e índigo.

## 2. A história (storytelling) e a cor de cada ato

A home conta, nesta ordem: **o mundo do cliente → o problema → como resolvemos → os produtos → a prova → a conversa**. O texto já existe. O que muda é a cor e o ritmo, que precisam marcar essa progressão.

1. **Hero, "o mundo do cliente":**
   - Fundo abismo com a foto de capa tingida em duotone abismo/índigo, com os realces puxando para o íris.
   - O azul aparece no botão e na animação.
2. **O problema (trabalho manual, custo):**
   - Fundo calcário/papel, sóbrio, quase sem cor.
   - Um único detalhe em íris-escuro: um número ou um fio.
   - O cliente se reconhece nessa calma desconfortável.
3. **Como resolvemos (método/rotinas):**
   - Faixa índigo, ou gradiente petróleo → índigo, com fios finos em íris que se desenham uma vez.
   - É a virada da história, o momento em que a cor "acende".
4. **Produtos:**
   - Cada produto ganha **um tom da família** como identidade: petróleo, índigo, íris e violeta. O tom aparece só no fio superior do card, no ícone e no índice/numeração. O fundo continua claro.
   - Na página Produtos, a mesma identidade se repete em cada seção. É a lógica dos "decks" da referência, discreta.
5. **Prova (simulação de custo):**
   - Bloco índigo, com o valor em reais em íris e grande, contando.
   - É o momento mais vivo da página.
6. **A conversa (CTA e rodapé):**
   - Abismo com um brilho muito suave de petróleo → índigo num canto.
   - O botão é íris.
   - Fecha o ciclo voltando ao tom do hero.

Nas outras páginas (Produtos, Quem somos, Time):
- A abertura usa a mesma linguagem do hero, só que mais baixa: abismo e foto tingida.
- Depois vêm faixas claras, com no máximo uma faixa de cor por página.
- O usuário precisa sentir que está no mesmo site em qualquer página.

## 3. Tipografia: tech + tradição (a mesma lógica da referência, invertida)

- **Manrope**, a fonte da marca, em todos os títulos, na interface e no corpo. Títulos grandes, peso 500 ou 600, tracking negativo (-0,03 a -0,04 em). É o lado tech.
- **Newsreader**, serifada OFL, instância estática romana com `opsz` em torno de 36–48 e peso 400, auto-hospedada em WOFF2 (gerar com fontTools/pyftsubset, latin + latin-ext). Usar **só** nos parágrafos-lead (o texto grande logo abaixo de cada H1/H2), em citações e em frases de destaque. É o lado "old money", a voz humana e experiente.
- Números: Manrope com `font-variant-numeric: tabular-nums`.
- Converter a Manrope de TTF para WOFF2 (variável ou estática) para reduzir peso.

## 4. Imagens: o que dá coesão

- **Todas** as fotos do site recebem o mesmo tratamento de marca: **duotone**, com sombras em abismo/índigo e luzes em calcário/lavanda. A foto de capa pode receber um leve terceiro tom em íris nos realces.
- O tratamento é processado no arquivo com Python/PIL (o ImageMagick não está instalado). Exportar WebP + JPEG de fallback (`<picture>`), largura máxima de 2000 px no hero e 1600 px no resto.
- Atualizar `dist/assets/img/CREDITS.txt` com fonte, autor e licença de cada imagem.

### Imagem de capa (crítica)

Ela precisa contar quem somos: **tecnologia para o backoffice do mercado financeiro**. O executor pesquisa e escolhe na internet, **apenas Unsplash ou Pexels** (licença livre para uso comercial). Busque e compare pelo menos 8 candidatas antes de escolher.

Direções boas:
- mesa de operação ou backoffice com telas de planilhas, extratos, conciliação e gráficos;
- detalhe de mãos e teclado com dados financeiros na tela;
- vista noturna de escritório em prédio corporativo com telas acesas;
- close de tela com tabela de números e gráficos, com profundidade de campo rasa.

Critérios:
- funciona bem em duotone escuro;
- tem área calma à esquerda para o texto;
- nada de clichê como aperto de mão, moeda, cofre ou robô;
- sem rostos identificáveis;
- nada de Pequim/Xangai nem de skyline genérica de outro país;
- se for cidade, preferir São Paulo (Faria Lima/Paulista).

As outras fotos (backoffice, trust, about, cta-skyline) também podem ser trocadas por imagens mais coerentes com a história, pelos mesmos critérios.

## 5. Animação do hero: substituir o diagrama atual

O diagrama atual (chips ligados por linhas com pulsos) parece genérico e "feito por IA". Substituir por uma peça que pareça um **produto real de software financeiro**, ao nível de Linear, Stripe ou Bloomberg em versão elegante.

Os rótulos que já existem precisam permanecer como texto, porque fazem parte do conteúdo: Custodiantes, Corretoras, Extratos em PDF, Planilhas, Redução de custos, Controle de riscos e Ganho de escala. O `aria-label` também se mantém.

Conceito sugerido, a **"mesa de conciliação"**:
- À esquerda, as 4 fontes de dado aparecem como linhas de um painel. Cada linha tem um ícone de traço fino e o rótulo existente.
- Valores numéricos fictícios em `tabular-nums` entram em sequência, um após o outro.
- Fios de 1 px convergem para o símbolo `alt` (o logo existente), que fica no centro, num cartão sóbrio.
- À direita, os 3 resultados aparecem como métricas, cada uma com um mini indicador: uma barra que preenche ou uma sparkline em íris/violeta que se desenha.
- Ritmo calmo e preciso: um ciclo a cada 6–8 s, easing suave e nada de quique.
- Movimento só em `transform`/`opacity` e `stroke-dashoffset`.
- Sem partículas, glow, neon, anel pulsante ou texto aparecendo letra por letra.

Requisitos técnicos:
- O botão de pausa controla a animação.
- Com `prefers-reduced-motion`, mostrar o estado final estático.
- No celular, a peça vira uma versão simplificada abaixo do texto, ou some.

## 6. Movimento no resto do site

- Revelação de entrada única, curta (opacidade e translação de até 16 px), ao rolar.
- Fios em íris se desenham uma vez nas seções de método e produtos.
- Contagem do valor da simulação (com debounce de 250 ms).
- Hover dos cards: o fio superior na cor do produto cresce, e uma sombra muito suave aparece.
- Sem letreiro correndo, sem parallax pesado e sem header que some.

## 7. Componentes

- **Botão principal:** fundo íris, texto `#0E1830`, raio de 2 px, seta SVG. No hover, o fundo clareia levemente e a seta se move 3 px. Sem salto.
- **Botão secundário no escuro:** contorno de 1 px calcário a 40% de opacidade. No claro: texto tinta com sublinhado.
- **Header:** calcário translúcido com blur ao rolar. Nas páginas com hero escuro, o header começa transparente com logo `limestone` e vira claro ao rolar. O item ativo do menu ganha um ponto íris-escuro.
- **Eyebrows (rótulos pequenos):** Manrope 600, 12 px, tracking de 0,14 em. No escuro, em íris; no claro, em íris-escuro.
- **Rodapé:** abismo, fios em petróleo e logo limestone.

## 8. Verificação obrigatória do executor

- Servir `dist/` localmente (`npx -y serve@14.2.4 dist -l 4173`, que resolve as URLs sem `.html`) e conferir as 4 páginas em 1440 px e 390 px de largura.
- Confirmar que o texto é idêntico: comparar o texto visível de cada página antes e depois. O antes está no commit `7b2ad8f`. Pode mudar a marcação; não pode mudar uma palavra.
- Garantir que não há imagens quebradas nem erros no console e que todos os links internos funcionam.
- Conferir os contrastes AA de todos os pares de texto usados.
