---
name: URBS Design System
description: Civic-grade design system for the URBS Card Recharge Totem — three-layer tokens, kiosk-truth components, light + dark theming.
colors:
  urbs-brand-green: "#2ECE78"
  urbs-brand-green-dark: "#25A862"
  urbs-brand-teal: "#00B4AE"
  urbs-brand-teal-aa: "#006F6B"
  urbs-aqua: "#B1FFFA"
  curitiba-navy-deep: "#1A2332"
  curitiba-navy: "#1C2A3A"
  slate-deep: "#526679"
  slate-aa: "#5E6F81"
  slate: "#6B7B8D"
  slate-light: "#9EAAB7"
  slate-pale: "#C8CDD5"
  slate-paler: "#E5E8ED"
  urbs-grey: "#F0F2F5"
  urbs-white: "#FFFFFF"
  feedback-error: "#E5484D"
  feedback-warning: "#F5A623"
typography:
  display:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "52px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-1.5px"
  headline:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.8px"
  title:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "normal"
  body:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.12em"
rounded:
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "14px"
  "2xl": "16px"
  full: "999px"
spacing:
  "1": "4px"
  xs: "6px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "24": "96px"
components:
  button-primary:
    backgroundColor: "{colors.urbs-brand-green}"
    textColor: "{colors.urbs-white}"
    rounded: "{rounded.lg}"
    padding: "0 24px"
    height: "52px"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.urbs-brand-green-dark}"
    textColor: "{colors.urbs-white}"
  button-secondary:
    backgroundColor: "{colors.urbs-white}"
    textColor: "{colors.curitiba-navy-deep}"
    rounded: "{rounded.lg}"
    padding: "0 24px"
    height: "52px"
    typography: "{typography.body}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.urbs-brand-teal-aa}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "44px"
    typography: "{typography.body}"
  card:
    backgroundColor: "{colors.urbs-white}"
    textColor: "{colors.curitiba-navy-deep}"
    rounded: "{rounded.xl}"
    padding: "24px"
  card-hover:
    backgroundColor: "{colors.urbs-white}"
    textColor: "{colors.curitiba-navy-deep}"
  input:
    backgroundColor: "{colors.urbs-white}"
    textColor: "{colors.curitiba-navy-deep}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "52px"
    typography: "{typography.body}"
  chip:
    backgroundColor: "{colors.urbs-grey}"
    textColor: "{colors.slate-deep}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    typography: "{typography.label}"
  balance-pill:
    backgroundColor: "{colors.urbs-white}"
    textColor: "{colors.urbs-brand-green}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
    typography: "{typography.title}"
---

# Design System: URBS Design System

## 1. Overview

**Creative North Star: "The Civic Specimen"**

Cada componente do URBS DS está exposto como peça de evidência num gabinete civil — etiquetado, contextualizado, com proveniência. A docs site não é uma vitrine SaaS, é um catálogo: micro-tipografia precisa, eyebrows com função semântica, composição quase museológica. O sistema serve a um produto público real (totem de recarga em terminais de Curitiba) e essa origem civic-utility é a âncora estética.

A página é o produto. O register é **brand**: hero forte, foundations apresentadas como artefatos, `process/` exposto como camada de portfolio. Mas a personalidade herdada do produto-mãe é **Confiável · Civil · Eficiente** — e isso significa que mesmo sendo brand, o sistema rejeita ornamento gratuito. Tudo o que aparece tem função de evidência ou de orientação. Não há decoração.

O DS rejeita explicitamente: site de prefeitura genérico (.gov.br), SaaS template (Linear-clone, Stripe-clone, hero gradient roxo), dashboard Vercel/Notion (sidebar + grid de cards cinza-claro), portfolio AI-gerado (Inter font, gradient mesh, glassmorphism, cards aninhados). A docs site usa o próprio sistema que documenta — token violation no chrome da própria doc é falha de credibilidade.

**Key Characteristics:**
- Civic-utility sobre tech-startup. Transit-grade sobre cinematic.
- Three-layer token architecture exposta. Componentes consomem a camada componente; hex no componente é bug.
- Light theme primário (`#F0F2F5` bg / `#FFFFFF` surface); dark theme calibrado (`#0A0A0A` / `#111111`) com brand green flipando para aqua.
- Outfit variable (latin subset, self-hosted, ~30KB woff2). Sem Google Fonts request.
- Flat-by-default; sombras só aparecem como resposta a estado (hover, focus, active).
- Kiosk-truth: preview stages renderizam componentes em `#FFFFFF` / `#1C2A3A` (surfaces reais do produto), nunca no chrome da doc.

## 2. Colors: The URBS Civic Palette

A paleta é herdada do logotipo URBS oficial e calibrada para coexistir com a foto-base do skyline de Curitiba (overlay multiply de navy-800 a 98%). Verde é o carimbo de marca; teal é apoio funcional; aqua é a face dark-mode da marca; navy é o palco de profundidade. Slate é a única escala neutra — sem cinza puro em nenhum lugar do sistema.

### Primary
- **URBS Brand Green** (`#2ECE78`): cor da marca; CTAs primários, success states, valores positivos (saldo). É o sinal mais forte do sistema e aparece em ≤15% de qualquer tela.
- **URBS Brand Green Dark** (`#25A862`): hover state do primário; nunca usado como cor padrão.

### Secondary
- **URBS Brand Teal** (`#00B4AE`): accent de apoio. Pílulas de tag, ícones decorativos, focus ring (2px), borders esmaecidas (`accent/20`), backgrounds esmaecidos (`accent/8`).
- **URBS Brand Teal AA** (`#006F6B`): variante AA-safe para texto sobre `urbs-grey`. Usada em eyebrows, links inline, copy de chips. Mantida separada do `urbs-brand-teal` para que decoração e texto não compartilhem o mesmo token.

### Tertiary
- **URBS Aqua** (`#B1FFFA`): cor oficial do logotipo URBS em contexto escuro. Usada como wordmark sobre dark-panel e como flip do brand green em dark mode (mantém o ritmo monochrome-aqua). Nunca como CTA funcional em light mode.

### Neutral — Curitiba Navy
- **Curitiba Navy Deep** (`#1A2332`): texto body em light mode; cor de máxima ênfase.
- **Curitiba Navy** (`#1C2A3A`): dark-panel surface; usado como overlay multiply (`rgba(28, 42, 58, 0.98)`) sobre a foto do skyline. Nunca consumido como cor sólida — sempre como `::before` com `mix-blend-mode: multiply`.

### Neutral — Slate Scale
- **Slate Deep** (`#526679`): texto secundário (sub-títulos, descrição). AA 4.5:1 sobre `urbs-grey`.
- **Slate AA** (`#5E6F81`): texto muted no chrome da doc. AA 5:1 sobre `urbs-white`.
- **Slate** (`#6B7B8D`): texto secundário em preview stages (kiosk-truth) — não passa AA, mas a reset do `[data-preview-stage]` força o token para garantir 1:1 com produção.
- **Slate Light** (`#9EAAB7`): texto muted em preview stages.
- **Slate Pale** (`#C8CDD5`): borders fortes (botões secundários, separadores ativos).
- **Slate Paler** (`#E5E8ED`): borders padrão (cards, inputs, separadores tênues).
- **URBS Grey** (`#F0F2F5`): bg de página principal.
- **URBS White** (`#FFFFFF`): surface de cards, inputs, top bar.

### Feedback
- **Feedback Error** (`#E5484D`): erros, saldo insuficiente, ações destrutivas.
- **Feedback Warning** (`#F5A623`): avisos, saldo baixo (não-bloqueante).

### Translucent Tints — sistema de tokens semi-transparentes

A paleta primitiva é opaca; mas o totem precisa de tints translúcidas em três contextos: (1) brancos sobre o overlay multiply da foto de Curitiba (TopBar pílulas, BanknoteDeposit live-feed), (2) pretos como recess inside dark-panels (slot do cartão, drop-shadow do SVG), (3) brand greens/teals/red/amber em estados de feedback (success bg, failure border, warning fill). Cada caso é semantizado: componentes consomem por intenção (`--color-on-dark-text-muted`), nunca por número de alpha.

**On-dark surfaces.** Camada de pílulas, borders e text sobre o dark-overlay. Quatro níveis de text (`text-faint`, `text-muted`, `text`, `text-strong`) e dois de border (`border`, `border-strong`); duas surfaces translúcidas (`surface-faint`, `surface`) e um alias para o navy-800@0.85 forte (`surface-strong` aponta para `--color-numpad-key`, mantendo coerência). Os níveis foram destilados de 16 sites com 9 alphas — a redução para 9 tokens preserva a hierarquia visual sem normalizar drift.

**On-dark recess.** Black-tinted layers para superfícies "afundadas" sobre dark (`recess` 30%) e detalhe interno + drop-shadow filter (`shadow-tint` 40%). Dois níveis cobrem 8 sites sem ambiguidade.

**Success tints (7 níveis).** Verde da marca em escala progressiva: `bg-faint` (4%) → `bg` (10%) → `tint-soft` (12%) → `border-faint` (15%) → `tint-medium` (22%) → `border` (30%) → `tint-strong` (35%). Sete níveis preservam três valores hand-tuned por afinação visual deliberada (Confirmation success check shadow @22%, PaymentMethod selected card shadow soft @12% e strong @35%) que não podem ser flattened para uma escala mais grossa.

**Accent tints (3 níveis).** Teal em `bg-faint` (6%), `border` (20% — também usado por SplashLoader ring) e `strong` (40% — ScreenSaver gradient ring).

**Feedback tints.** Error e warning em duas intensidades cada (`bg` + `border`), espelhando o pattern semântico das outras famílias.

### Named Rules

**The Aqua-Flip Rule.** Em dark mode, `--color-primary` e `--color-accent` flipam para `urbs-aqua` (`#B1FFFA`). O brand green saturado quebra o ritmo monochrome-aqua dark. Apenas `--color-success` (checkmarks, feedback positivo) permanece verde — a função semântica supera a coerência cromática.

**The Tinted-Neutral Rule.** Não há `#000` nem cinza puro no sistema. Slate é tintada para slightly-blue (chroma toward navy hue). A única exceção é dark mode, onde o sistema usa neutros achromáticos (`#0A0A0A`, `#111111`) — decisão deliberada para que o aqua mark fique elétrico contra eles.

**The Semantic-Alpha Rule.** Todo rgba inline em componente é bug. Translucent tints vivem em tokens nomeados por intenção (`--color-on-dark-text-muted`, `--color-success-tint-soft`), nunca por número de alpha. Quando uma intensidade aparece duas vezes no mesmo intent, vira token; quando aparece uma vez mas representa um padrão DS (ex: pílula em overlay, slot recessed), também vira token. Apenas alphas únicos com intent isolado e não-generalizável (ex: TopBar pílulas em overlay light @92/95%) ficam inline com comentário registrando o motivo. Sentinelas — valores hand-tuned por afinação visual deliberada — preservam o número exato no token mesmo quando consolidação seria tentadora.

**The Kiosk-Truth Reset Rule.** Componentes embarcados em preview stages (`[data-preview-stage]`) sempre renderizam com os tokens primitivos do kiosk, nunca com os tokens AA-shifted da doc. O contrato 1:1 com produção é absoluto, mesmo quando força exceção WCAG documentada.

## 3. Typography

**Display Font:** Outfit (Variable, weights 100–900, latin subset, self-hosted .woff2)
**Body Font:** Outfit (mesma família — single sans, weight contrast carrega a hierarquia)
**Mono Font:** ui-monospace, SFMono-Regular, Menlo, Monaco, "Cascadia Mono", "Roboto Mono", monospace

**Character:** Outfit é geométrica, neutra, com terminais limpos e contadores generosos. Carrega leveza sem virar editorial-magazine. A escolha rejeita explicitamente Inter (overused) e fontes de sistema (anônimo demais). O latin-only subset (PT/EN/ES) mantém o asset em ~30KB; sem requisição Google Fonts em runtime.

### Hierarchy
- **Display** (700, 52px, line-height 1.1, tracking -1.5px): hero da landing. Single-tier — sub-títulos não escalam display.
- **Headline / H1** (700, 32px, line-height 1.15, tracking -0.8px): títulos de página.
- **Title / H2** (700, 24px, line-height 1.25): títulos de seção dentro de página.
- **Body** (400, 16px, line-height 1.5): prose. Capped em 65–75ch via `--container-prose: 72ch`.
- **Label / Eyebrow** (600, 12px, line-height 1, tracking 0.12em uppercase): rótulos sobre headlines (`URBS`, `FOUNDATION`, `LIBRARY`, `REFERENCE`). Sempre em `urbs-brand-teal-aa` para AA.

Escala secundária do shell da doc: Tailwind text-xs → text-6xl preservada, mas use os 5 tiers acima como guia de hierarquia. Números do produto (saldo) são `tabular-nums` 72px peso 800, kiosk-only.

### Named Rules

**The Single-Family Rule.** Outfit carrega tudo. Não há serif para display, nem mono para subtítulos. Hierarquia vem de peso (400/600/700/800) + tamanho + tracking — nunca de família.

**The Negative-Tracking Rule.** Display e Headline usam tracking negativo (-1.5px / -0.8px) para que peso 700 não pareça inflated em tamanhos grandes. Body e abaixo usam `normal` ou positivo — texto pequeno precisa de respiro.

**The Eyebrow Rule (Two-Tier).** Eyebrows são 12px, 600, uppercase, sempre em `urbs-brand-teal-aa`. São rótulos semânticos (`URBS`, `FOUNDATION`, etc.), não decoração — quando aparecem, classificam o conteúdo abaixo. **Dois tiers de tracking, por tamanho do contexto:** página-level (PageHeader, foundation section labels) usa `tracking-eyebrow` (0.12em) para presença visual sobre H1/H2; chrome-level (sidebar group labels, mobile drawer, PreviewSpec dt, PropsTable thead) usa `tracking-wide` (0.08em) para ler como meta-informação ao lado do conteúdo principal. Nunca usar valores arbitrários (`tracking-[0.06em]`, `tracking-[0.08em]`) — sempre o token nomeado.

## 4. Elevation

O sistema é **flat-by-default**. Superfícies (cards, surface-raised, top bar) repousam sem sombra. Sombras só aparecem como resposta a estado: `hover` em cards de navegação eleva `shadow-md`; `focus-visible` projeta um outline de 2px teal; o resto da página é plano. Profundidade vem de hierarquia tipográfica e composição, não de blur.

A vocabulário de sombras existe (4 níveis Geist-inspired) mas é usado com parcimônia — quase apenas no estado `hover`.

### Shadow Vocabulary
- **Shadow XS** (`box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04)`): borda inferior sutil em headers stick-y. Quase imperceptível.
- **Shadow SM** (`box-shadow: 0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)`): pequenos elementos pop, dropdowns ativos.
- **Shadow MD** (`box-shadow: 0 4px 8px -2px rgba(16, 24, 40, 0.08), 0 2px 4px -2px rgba(16, 24, 40, 0.04)`): cards em hover. Estado de "pickable".
- **Shadow LG** (`box-shadow: 0 12px 16px -4px rgba(16, 24, 40, 0.08), 0 4px 6px -2px rgba(16, 24, 40, 0.04)`): modais, popovers significativos. Reservado para sobreposições.

Em dark mode todas as sombras saem para black com opacity 0.3–0.6 — quase invisíveis, mas presentes para preservar a sintaxe.

### Named Rules

**The Flat-At-Rest Rule.** Surfaces são planas. Sombra é sempre evento, nunca estado padrão. Se um componente carrega sombra parado, é bug — exceto modais/popovers que existem precisamente para flutuar.

**The Geist-Soft Rule.** Sombras são neutras (`rgba(16, 24, 40, ...)`, navy-tinted), opacity ≤8%, offsets ≤12px. Sem drop-shadow forte, sem `box-shadow` colorido por brand. A profundidade é elegante, não dramática.

## 5. Components

Cada componente tem o caráter "confiante e calmo": pesos visuais respeitáveis (alturas 44/52/60), cantos médios (10–12px), sem ornamento, foco-ring teal explícito. Tátil sem grita.

### Buttons
- **Shape:** cantos médios (`rounded-lg`, 12px). Não-pill (que vira chip), não-square (que vira brutalist).
- **Heights:** sm 44px / md 52px / lg 60px. Md é o padrão.
- **Primary:** bg `urbs-brand-green`, text `urbs-white`, padding horizontal 24px. Hover: bg `urbs-brand-green-dark`, transition 200ms. Focus: outline 2px `urbs-brand-teal`, offset 2px.
- **Secondary:** bg `urbs-white`, text `curitiba-navy-deep`, border 1px `slate-pale`. Hover: border `slate-deep`, bg `urbs-grey`.
- **Ghost:** bg transparent, text `urbs-brand-teal-aa`, sem border. Hover: bg `urbs-grey`. Padding horizontal 16px, height 44px.
- **CTA Button (kiosk):** primary com height 60px e tipografia maior — para ações terminais (confirmar pagamento, finalizar).

### Chips
- **Style:** bg `urbs-grey`, text `slate-deep`, padding 8px 16px, rounded-sm (8px). Tipografia label (12px / 600 / 0.12em).
- **Inline (landing hero):** bg `urbs-brand-teal/8`, border 1px `urbs-brand-teal/20`, dot `urbs-brand-teal` 6px à esquerda. Hold tipografia body (14px) — "tag de spec", não eyebrow.

### Cards / Containers
- **Corner Style:** `rounded-xl` (14px) para cards de navegação na landing; `rounded-2xl` (16px) para o `--card-border-radius` específico do produto (saldo, payment selection).
- **Background:** `urbs-white` (`urbs-grey` em surface-sunken).
- **Border:** 1px `slate-paler`. Em hover: `urbs-brand-teal/40`.
- **Shadow Strategy:** flat at rest. Hover eleva `shadow-md` + translate-y -2px.
- **Internal Padding:** 24px (`spacing.6`). Cards densos podem usar 16px; cards hero 32px+.

### Inputs / Fields
- **Style:** bg `urbs-white`, border 1px `slate-pale`, rounded-sm (8px), height 52px, padding horizontal 16px.
- **Focus:** outline 2px `urbs-brand-teal`, outline-offset 2px, border-radius 4px. Mesmo focus-ring para todo input/button/link — consistência absoluta.
- **Error:** border `feedback-error`, helper text `feedback-error`. Sem fundo tintado (mantém calmo).
- **Disabled:** opacity 0.5, cursor not-allowed. Sem mudança de cor.

### Navigation (Sidebar + TopBar)
- **Sidebar:** width 280px, bg `urbs-white`, border-right 1px `slate-paler`. Items são links text-base, padding 8px 16px, rounded-sm. Active state: pill animada (transform-based slide, não View Transitions API morph) — bg `urbs-grey`, text `urbs-brand-teal-aa`.
- **TopBar:** height 64px, bg `urbs-white/80` com backdrop-blur, border-bottom 1px `slate-paler`. Wordmark à esquerda (`color-wordmark`, context-aware), theme toggle + mobile drawer trigger à direita. Z-index 100.
- **Mobile Drawer:** slide-in da direita, bg `urbs-white`, ESC e overlay-click fecham. Apenas <768px.

### Balance Pill (Signature — kiosk)
- **Style:** rounded-full (999px), bg `urbs-white`, text `urbs-brand-green` 700 com `tabular-nums`. Padding 12px 24px. Nunca em sombra — flat sobre dark-panel ou sobre `urbs-grey`.
- **Variants:** `compact` (em TopBar do kiosk) e `centered` (em HomeBalance, com label `text-xs uppercase tracking-eyebrow` em `slate-deep` acima).

### View Transitions
- **Scope:** apenas o `<main>` carrega `transition:name="docs-main"`. Sidebar e TopBar saem do snapshot e trocam instantaneamente — assim a active-state pill na sidebar landa no mesmo instante em que o conteúdo entra.
- **Sequence:** outgoing fade-out 200ms, incoming fade-in 220ms com delay 200ms. Sequencial, não simultâneo.
- **Reduced motion:** colapsado para 0.01ms; trocas instantâneas.

## 6. Do's and Don'ts

### Do:
- **Do** consumir tokens da camada componente (`--color-primary`, `--space-6`, `--radius-lg`). Hex no componente é bug.
- **Do** usar Outfit weight contrast para hierarquia (400 body / 600 label / 700 título / 800 número kiosk).
- **Do** começar componentes flat. Sombra entra apenas em hover/focus/active.
- **Do** usar `urbs-brand-teal-aa` (`#006F6B`) para qualquer texto teal sobre `urbs-grey` ou `urbs-white`. AA 4.5:1 obrigatório.
- **Do** usar `[data-preview-stage]` em qualquer container que renderize componente real do kiosk — força reset para tokens de produção.
- **Do** capear linhas de prose em 65–75ch (`--container-prose: 72ch`).
- **Do** respeitar `prefers-reduced-motion` em CSS *e* em código JS (Framer Motion `useReducedMotion`).
- **Do** flipar `--color-primary` e `--color-accent` para `urbs-aqua` em dark mode. `--color-success` permanece verde por função semântica.
- **Do** posicionar a `Curitiba Navy` (`#1C2A3A`) sempre como `::before` com `mix-blend-mode: multiply` sobre a foto-base — nunca como cor sólida.

### Don't:
- **Don't** usar `#000` ou cinza puro. Tudo que for "neutro" passa pela `slate-*` scale (slightly navy-tinted).
- **Don't** usar Inter, system fonts, ou Google Fonts CDN. Outfit é self-hosted, latin-only.
- **Don't** usar `border-left` ou `border-right` >1px como acento colorido em cards, callouts ou alerts. Side-stripe borders são banidas.
- **Don't** aplicar `background-clip: text` com gradient (gradient text). Ênfase via peso ou tamanho, sempre.
- **Don't** usar glassmorphism ou backdrop-blur como decoração. Backdrop-blur é permitido apenas no TopBar (sticky chrome) com bg semi-opaco.
- **Don't** aninhar cards. Card dentro de card é always wrong (regra absoluta do sistema).
- **Don't** usar gradient mesh, hero gradient roxo, ou qualquer chrome SaaS-template. Anti-reference declarada em PRODUCT.md.
- **Don't** usar `em dash` em copy. Use vírgulas, dois-pontos, ponto-e-vírgula, parênteses ou ponto (registro seco, sem floreio tipográfico). `--` também não.
- **Don't** animar layout properties (`width`, `height`, `top`, `left`). Use `transform` e `opacity`.
- **Don't** usar bounce/elastic easing. Curvas exponenciais (`ease-out-quart`, `quint`, `expo`) only.
- **Don't** quebrar o contrato kiosk-truth nas previews. Se um token AA-safe da doc renderiza diferente da produção dentro de `[data-preview-stage]`, é bug — não decisão criativa.
- **Don't** introduzir um componente novo sem que ele exista (ou esteja para existir) no `urbs-totem/`. A docs site espelha produção, não cria patterns.
