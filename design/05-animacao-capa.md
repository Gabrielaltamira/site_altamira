# Animação da capa: "Do dado ao modelo"

Data: 16 nov. 2026. Substitui a "mesa de conciliação" (seção 5 do `04-direcao-final.md`). Todas as outras regras do 04 continuam valendo: família de cores, dose de cor, texto intacto, acessibilidade.

## Por que a mesa saiu

O dono apontou três problemas:
1. Parecia "implementamos sistema, organizamos dado", quando a mensagem precisa ser **IA de alto nível aplicada ao backoffice**.
2. Era um cartão com borda, solto no meio da capa, sem conversar com a foto nem com o título.
3. A animação precisa **ser a capa**: sem bordas, sem limites, parte da imagem.

## O que pesquisei

- Heróis de IA com "rede neural de partículas" (nós ligados por linhas e um brilho em gradiente) viraram componente de marketplace. Exemplos: o [Neural Dawn AI Hero](https://21st.dev/@muhammad-binsalman/components/neural-dawn-ai-hero) e os presets do [Synaptic Pro](https://www.framer.com/marketplace/components/synaptic-pro/). Isso é exatamente o "cara de feito por IA" que precisamos evitar.
- As referências de mais nível, como o [Razorpay Sprint 2026](https://uiuxshowcase.com/resources/razorpay-sprint-2026/) e as listas da [Blend](https://www.blendb2b.com/blog/best-ai-website-examples) e da [Veza](https://www.vezadigital.com/post/best-ai-website-design-examples), usam **um único momento visual de assinatura**, ligado à mensagem. O resto da página fica contido, e a clareza vem antes do efeito.
- Conclusão: a animação não pode ser genérica. Ela precisa nascer **da própria foto de capa**, que é um terminal de cotações cheio de colunas de números, e contar a nossa história.

## Conceito

Os números da tela do terminal **se desprendem da foto**, se organizam e, por meio do treinamento, viram um modelo de IA. A animação é uma camada de luz sobre a foto, não um objeto em cima dela.

Narrativa em 4 atos, num ciclo lento de cerca de 16 s:

1. **Dado bruto (0–3 s).**
   - Na metade direita da capa, centenas de pequenos elementos tipográficos, como dígitos e traços curtos de "células" de planilha, flutuam soltos, desalinhados, com opacidade baixa (névoa).
   - Eles parecem ter saído das colunas do terminal ao fundo e seguem a mesma inclinação e o mesmo ritmo de colunas da foto.
   - Perto deles surgem, discretos, os rótulos **Custodiantes, Corretoras, Extratos em PDF e Planilhas** (eyebrow pequena, névoa): são as fontes do dado.
2. **Organização (3–6 s).**
   - Os elementos deslizam, com easing suave, para uma grade limpa de colunas, uma matriz.
   - Uma linha de varredura fina em íris atravessa a grade uma vez.
   - É o momento "o caos virou base".
3. **Treinamento (6–11 s).**
   - A grade se dobra em camadas: 4 ou 5 superfícies curvas, finas, em leve perspectiva, como planos de um espaço de embeddings.
   - Os pontos passam a viver nessas camadas.
   - Um pulso de luz em gradiente íris → violeta atravessa as camadas da esquerda para a direita, como uma passagem de treino, e fios muito finos de conexão aparecem só entre os pontos que estão sendo ativados e somem logo depois. Nunca é uma teia completa.
4. **O modelo (11–16 s).**
   - As camadas convergem numa forma única, calma e precisa: um volume de pontos organizado (uma esfera ou um toro de malha, ou um "núcleo" com órbitas finas), que respira de forma quase imperceptível.
   - Desse núcleo saem 3 traços finos que levam aos rótulos **Redução de custos, Controle de riscos e Ganho de escala** (eyebrow, íris).
   - Depois de alguns segundos, o modelo se dissolve de volta em dado bruto e o ciclo recomeça.

## Integração com a capa (o ponto mais importante)

- **Sem borda, cartão nem fundo próprio.** Um `<canvas>` ocupa a capa inteira (`position:absolute; inset:0`), entre a foto e o texto.
- Uma máscara em gradiente faz a animação nascer forte à direita e **sumir antes do texto**. O título e o parágrafo ficam sempre sobre fundo calmo.
- Usar `mix-blend-mode: screen`, ou desenhar com cores claras de baixa opacidade, para que a animação pareça luz saindo da tela do terminal da foto.
- A foto continua visível; se precisar, escurecer um pouco a foto no lado direito para a animação ganhar leitura.
- O centro de massa da animação fica alinhado à área da foto onde estão as colunas de números, então a história começa literalmente na imagem.
- Os 7 rótulos continuam como texto HTML real, posicionados sobre o canvas por coordenadas calculadas no JS. Precisam ser legíveis (AA) e acessíveis, e o `aria-label` do diagrama se mantém. Eles aparecem e somem com a fase correspondente. Sem JS, ou com movimento reduzido, ficam visíveis no estado final.

## Estética

- Cores só da família: pontos em névoa e calcário com alpha de 0,25–0,7; íris para a varredura e os pulsos; violeta só no fim do gradiente do pulso e no núcleo. Sem neon, sem glow forte, sem bloom. No máximo um halo muito suave, de 8–12 px de blur com alpha menor que 0,15, no núcleo.
- Elementos pequenos e nítidos: pontos de 1–2 px, dígitos em Manrope de 9–11 px com `tabular-nums`, traços de 0,75–1 px. A elegância vem da precisão e da densidade, não do brilho.
- Movimento com easing suave (cubic ou spring amortecido), sem quique e sem velocidade alta. Cada transição leva de 1,5 a 3 s.
- Sutileza interativa opcional: parallax de 6–10 px seguindo o mouse e nada além disso.
- Fica PROIBIDO:
  - teia de nós completa;
  - partículas explodindo;
  - texto letra por letra;
  - cérebro, chip, robô;
  - qualquer forma "clichê de IA".

## Técnica

- Canvas 2D puro, sem biblioteca e sem WebGL, num único arquivo JS (por exemplo `dist/hero-field.js`), carregado com `defer`.
- Respeitar `devicePixelRatio`, com limite em 2.
- Quantidade de elementos por largura de tela: cerca de 900 no desktop, 450 no tablet e 220 no celular.
- Alvo de 60 fps e no máximo cerca de 4 ms por quadro num laptop comum. Pré-calcular os alvos de cada fase e interpolar.
- Pausar quando a capa sai da tela (`IntersectionObserver`), quando a aba fica oculta (`visibilitychange`) e com o botão "Pausar movimento" existente, cuja preferência fica guardada em `localStorage`.
- Com `prefers-reduced-motion`, desenhar um quadro estático do ato 4 (o modelo com os 3 traços e todos os rótulos visíveis).
- No celular, o canvas fica atrás do texto em toda a capa, com opacidade menor, e os rótulos ficam ocultos visualmente (continuam no HTML).
- Redimensionamento com debounce, recalculando o layout.
- Remover todo o código, CSS e HTML da "mesa de conciliação" (`.desk` e as funções em `app.js`), mantendo o botão de pausa funcionando.
