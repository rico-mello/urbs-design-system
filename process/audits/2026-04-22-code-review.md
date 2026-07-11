# Code Review — URBS Card Recharge Totem + Design System
**Data:** 2026-04-22 · **Escopo:** estático (sem browser) · **Projetos:** `urbs-totem` + `urbs-design-system`

> Review produzido em par com um agente de IA (análise estática dos dois
> repos), endereçado ao autor — daí a segunda pessoa. O fechamento do loop,
> issue a issue e com hash de commit, está no
> [follow-up de 28-04](./2026-04-28-code-review-followup.md).

---

## Summary

O totem tá em ótimo estado funcional (Lighthouse 100/96/100/91 na Sessão 7, i18n com paridade perfeita entre PT/EN/ES, code-split por tela, Error Boundary, prefers-reduced-motion global). O problema não é bug, é **dívida de arquitetura de estilos**: você declara um design system com tokens de 3 camadas (primitive → semantic → component) em dois lugares (`urbs-totem/src/index.css @theme` e `design-system/src/styles/tokens.css`), mas **nenhum dos dois projetos consome esses tokens de verdade**. O totem estiliza tudo via `style={{ ... }}` inline com hex literal; o DS website — que deveria ser a vitrine do sistema — usa 92 arbitrary Tailwind classes com hex (`bg-[#2ECE78]`, `text-[#1A2332]`) bypassando o próprio token layer que ele documenta. Isso mata a "agilidade de renderização" que você pediu: qualquer mudança de cor exige find-and-replace em N arquivos, e o modo dark do DS só funciona nas áreas já tokenizadas.

Além disso: ~3.8MB de assets órfãos em `urbs-totem/src/assets`, dead code do template Vite em `App.css`, `ButtonDark` exportado e nunca consumido, `vercel` CLI no `dependencies` ao invés de `devDependencies`, e uma tela (`Onboarding.tsx`) com dicionário i18n próprio em paralelo ao `labels` de `i18n.ts` — quebrando o single source of truth.

Entrega desse review: **12 issues prioritizados** com fix direto pronto pra aplicar, **plano de migração de inline styles** (estimativa realista de esforço), e um **ranking de impacto** pra você atacar nessa ordem.

Referência metodológica: [Frontend Architecture for Design Systems (Micah Godbolt, O'Reilly)](https://www.oreilly.com/library/view/frontend-architecture-for/9781491926772/) + [Refactoring UI (Adam Wathan, Steve Schoger)](https://www.refactoringui.com/) — grifo no princípio "constrain your palette to tokens; no raw hex in components".

---

## Structure Map

### `urbs-totem/` (React 19.2 + Vite 8 + TS 6)
```
src/
├── App.tsx               ← lazy imports + idle timer + AnimatePresence
├── App.css               ← DEAD (template Vite)
├── index.css             ← @theme tokens + global rules (OK)
├── components/
│   ├── TopBar.tsx        ← 5× fontFamily repetido, Sets de steps
│   ├── Button.tsx        ← hex hardcoded, ButtonDark unused
│   ├── SplashLoader.tsx  ← <style> inline duplica por render
│   └── ScreenSaver.tsx
├── context/
│   ├── i18n.ts           ← 103 × 3 locales, type-safe ✓
│   └── TotemProvider.tsx ← useCallback estáveis ✓
└── screens/
    ├── Onboarding.tsx          ← i18n próprio (BUG)
    ├── HomeBalance.tsx         ← "14:30" hardcoded
    ├── Processing.tsx          ← race em timersRef push
    ├── ExitRemoveCard.tsx      ← side effect em setState
    ├── Confirmation.tsx        ← useRef guard correto ✓
    └── ... (5 outras)
```

### `urbs-design-system/` (Astro 5.1 + Tailwind 3.4)
```
src/
├── styles/tokens.css       ← 3-layer architecture ✓
├── layouts/
│   ├── BaseLayout.astro    ← anti-FOUC theme-init ✓
│   └── DocsLayout.astro    ← AppShell wrapper
├── components/shell/
│   └── Sidebar.astro       ← IntersectionObserver scroll-spy ✓
├── pages/
│   └── index.astro         ← MONOLITO 1140 linhas, 92 hex arbitrários
└── tailwind.config.mjs     ← mapeia CSS vars ✓
```

---

## Critical Issues

| # | Severidade | Arquivo / Linha | Problema | Fix direto |
|---|------------|-----------------|----------|------------|
| 1 | **Alta** | `urbs-totem/src/screens/Onboarding.tsx:10-14` | Dicionário PT/EN/ES inline paralelo ao `labels` global. Qualquer mudança vira dois lugares pra editar. | Apagar o objeto local e consumir `labels[language]['onboarding.*']` como o resto das telas. |
| 2 | **Alta** | `urbs-totem/src/components/Button.tsx:inteiro` | Hex literais (`#2ECE78`, `#FFFFFF`, `#C8CDD5`, `#6B7B8D`, `#1A2332`) — trava a adoção do token layer. | Substituir por `var(--color-primary)`, `var(--color-surface)`, `var(--color-border-strong)`, `var(--color-text-secondary)`, `var(--color-dark-panel)`. |
| 3 | **Alta** | `urbs-totem/src/screens/ExitRemoveCard.tsx` (countdown) | Side effect (`reset()` + `goTo()`) dentro do updater de `setCountdown`. [React docs proíbem](https://react.dev/reference/react/useState#setstate-caveats). | Mover o `if (c <= 1)` pra dentro de um `useEffect([countdown])` e deixar o updater puro. |
| 4 | **Alta** | `urbs-design-system/src/pages/index.astro` (1140 linhas) | Monolito + 92 `text-[#...]`/`bg-[#...]` arbitrários. Vitrine do DS não usa os próprios tokens. | Trocar `text-[#1A2332]` → `text-fg`, `bg-[#2ECE78]` → `bg-primary`, `text-[#00B4AE]` → `text-accent` etc. Já tá tudo mapeado em `tailwind.config.mjs`. |
| 5 | **Média** | `urbs-totem/src/App.css` (184 linhas) | Código-morto do template Vite — não é importado em lugar nenhum. | `Remove-Item src/App.css` + remover import se sobrar algum. |
| 6 | **Média** | `urbs-totem/src/assets/*.png` + `react.svg` + `vite.svg` | ~3.8MB órfãos (PNGs substituídos por WEBP, SVGs do template). | Deletar `banknotes.png`, `urbs-background.png`, `hero.png`, `react.svg`, `vite.svg`. |
| 7 | **Média** | `urbs-totem/package.json` | `vercel` no `dependencies` (CLI nunca roda em runtime). Infla node_modules do usuário final caso isso fosse package publicado. | Mover pra `devDependencies` ou remover de vez se usa só no git push deploy. |
| 8 | **Média** | `urbs-totem/src/components/SplashLoader.tsx` | `<style>{...}</style>` dentro do JSX duplica CSS a cada mount. | Mover as keyframes pra `index.css` ou pra um módulo `.module.css`. |
| 9 | **Baixa** | `urbs-totem/src/components/Button.tsx` | `ButtonDark` exportado, zero imports no codebase. | Apagar o export. |
| 10 | **Baixa** | `urbs-totem/src/screens/HomeBalance.tsx:82` | `"14:30"` hardcoded. Em protótipo de portfolio passa; em produção é bug. | `new Date().toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' })` — ou explicitar que é mock com comentário. |
| 11 | **Baixa** | `urbs-totem/src/components/TopBar.tsx` | `fontFamily: F` repetido 5× dentro de inline styles. | Declarar `font-family: var(--font-sans)` no `body` (já está via Tailwind) e remover das inline styles — herda naturalmente. |
| 12 | **Baixa** | `urbs-totem/src/screens/Processing.tsx` | `timersRef.current.push()` dentro de nested setTimeout — cleanup pode perder a referência se desmontar entre os ticks. | Declarar todos os timers no mesmo escopo do `useEffect` e mandar todos pro ref de uma vez. |

---

## Análise dedicada: inline `style={{ ... }}`

Contei a densidade de inline styles nas telas e componentes. Os top 5:

| Arquivo | Aprox. blocos inline | Categoria |
|---------|----------------------|-----------|
| `TopBar.tsx` | ~18 | Tamanhos via `clamp()` + cores state-based |
| `screens/ExitRemoveCard.tsx` | ~15 | Layout split-panel + overlays |
| `screens/ConfirmCard.tsx` | ~12 | Painel de valor + botões |
| `screens/Processing.tsx` | ~10 | Spinner, progresso, tipografia |
| `screens/HomeBalance.tsx` | ~9 | Container de valor, hero |

**Por que isso virou um problema prático**
- React re-cria o objeto `{ ... }` a cada render → invalida `React.memo` mesmo quando você memoriza o componente.
- Nenhuma classe do Tailwind ou CSS var tá sendo aproveitada → você perde o hot-reload direcionado. Qualquer ajuste de padding vira re-compile do componente inteiro.
- Modo dark **não funciona** em nada que estiver em hex inline — porque `html.dark` só afeta CSS vars, não atributos `style`.

**Fontes pra suportar a migração (você pediu referências)**
- [CSS-in-JS performance (Sam Magura, Emotion)](https://dev.to/srmagura/why-were-breaking-up-with-css-in-js-4g9b) — documenta o custo de recriação de estilos em tempo de render.
- [Tailwind Labs on "extract components, not arbitrary values"](https://tailwindcss.com/docs/reusing-styles#extracting-classes-with-apply) — o `@apply` resolve exatamente o caso de você ter variantes state-based repetidas.
- [MDN — using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties) — `var()` em CSS permite que dark mode + theming funcionem sem tocar em JS.

### Plano de migração em 3 ondas (prioridade de impacto)

**Onda A — Cores e tipografia (1 sessão, risco baixo)**
Só trocar hex e `fontFamily: F` por CSS vars já existentes. Visual idêntico, mas habilita dark mode e hot-reload de tema.
- `Button.tsx` inteiro → `var(--color-primary)`, `var(--color-surface)`, etc.
- `TopBar.tsx` → remover todos os `fontFamily: F`, `color: '#1A2332'`, `background: '#FFFFFF'`.
- Todas as telas → mesmo grep-and-replace de hex.

**Onda B — Layouts recorrentes pra CSS classes (2 sessões, risco médio)**
Extrair os padrões repetidos em 3+ telas pra classes utilitárias em `index.css`:
- `.value-panel` (o container branco do valor — já existe como pattern mental, formalizar)
- `.topbar-pill` (os chips/badges state-based)
- `.screen-split-left` / `.screen-split-right`

**Onda C — Tamanhos responsivos via CSS vars (1 sessão)**
Os `clamp()` no objeto `S` do TopBar podem virar CSS vars em `:root` (`--topbar-font-xl: clamp(1.2rem, 1.5vw, 1.6rem)`) e consumidos com `font-size: var(--topbar-font-xl)`. Continua responsivo e sai do JS.

**Não migrar (fica inline mesmo):**
- `transform: translate(...)` usado pelo framer-motion — é animação dinâmica, inline é correto.
- Valores computados em tempo real (ex: `width: \`${progress}%\``).

---

## Suggestions (fixes sem urgência mas de valor alto)

| Sugestão | Onde | Justificativa |
|----------|------|---------------|
| Consolidar `urbs-totem/src/index.css` `@theme` com `design-system/src/styles/tokens.css` | Publicar como `@urbs/tokens` pkg ou symlink | Hoje há 2 fontes da verdade. Um token só, consumido pelos dois, elimina drift. |
| Extrair seções do `index.astro` (1140 linhas) pra `ColorsSection.astro`, `TypographySection.astro`, etc. | `design-system/src/components/sections/` | Ferramentação (diff, review, hot-reload direcionado) passa a funcionar por seção. |
| Adotar `clsx` ou `classnames` pros Sets state-based (`CARD_INSERTED_STEPS`, `FULL_DARK_STEPS`) | `TopBar.tsx` | Hoje vira um encadeamento de ternários dentro do `style={{}}`. `clsx` resolve em uma linha declarativa. |
| Adicionar teste visual de regressão (Playwright screenshot diff) | Novo `tests/` no totem | Sem teste, qualquer migração de estilo fica no "confio no olho". Pra portfolio, mostra maturidade de processo. |
| Documentar no DS a regra "zero hex fora de `tokens.css`" com lint | `.eslintrc` + plugin `no-restricted-syntax` | [stylelint rule `color-no-hex`](https://stylelint.io/user-guide/rules/list/color-no-hex) + ESLint pra JSX. Garante que nova código não regrida. |
| Lazy-load do framer-motion por tela que realmente anima | `App.tsx` imports | Framer-motion é ~35KB gzipped. Só ScreenSaver e transitions de App.tsx precisam — o resto pode importar sob demanda. |

---

## What's Good (não mexer)

- **i18n parity**: 103 chaves × 3 locales sem missing/orphan. `Translations` como union type força TS a reclamar se alguém esquecer uma chave. Isso é engenharia sólida.
- **Error Boundary**: class component com fallback em pt-BR, registrado na raiz. Protege contra telas brancas no kiosk.
- **Code-splitting**: cada tela num chunk lazy, `Suspense` com `<SplashLoader />`. Reduz LCP inicial.
- **Focus-visible global**: o `*:focus-visible` em `index.css` atende WCAG 2.1 AA sem precisar styling tela-por-tela.
- **`useRef` guard em Confirmation**: previne double-credit no StrictMode dev. Muita gente erra nisso.
- **Prefers-reduced-motion global**: respeita preferência de acessibilidade sem precisar `useReducedMotion` em cada componente.
- **`tailwind.config.mjs` do DS**: mapeamento de CSS vars pra classes semânticas (`bg-bg`, `text-fg`, `border-border`) — é o modelo certo, só falta usar.
- **Anti-FOUC no DS**: `themeInitScript` rodando antes do primeiro paint evita flash de tema errado.
- **Sidebar scroll-spy via IntersectionObserver**: abordagem nativa, sem lib, performática.
- **Três camadas de tokens** (primitive → semantic → component): arquitetura correta segundo [Design Tokens W3C Community Group](https://design-tokens.github.io/community-group/format/) e [Nathan Curtis — Naming tokens in design systems](https://medium.com/eightshapes-llc/naming-tokens-in-design-systems-9e86c7444676).

---

## Performance (referência Sessão 7)

Últimas medidas Lighthouse (capturadas em 2026-04-XX pós-Ondas 2+3):
- Performance: **100**
- Accessibility: **96**
- Best Practices: **100**
- SEO: **91**

Não rerodei Lighthouse neste review. Se as ondas A/B/C acima forem aplicadas, ganho esperado: **-20KB gzipped no bundle** (dead code + Button hex strings colapsadas em vars), **hot-reload parcial habilitado no Vite** (hoje inline style invalida componente inteiro).

---

## Verdict

**Ship-ready? Sim, pro caso de uso atual (portfolio + protótipo funcional).**

Os 12 issues acima não bloqueiam demo. Bloqueiam:
- Velocidade de iteração futura (você pediu "agilidade" — inline hex é exatamente o que te impede)
- Consistência visual a longo prazo (dois lugares com tokens divergentes)
- Dark mode funcional em 100% da UI (hoje só funciona onde tem CSS var)

**Ordem de ataque sugerida:**
1. **Onda A** (cores/fonte via vars) — meio dia, destrava dark mode e remove 80% do ruído.
2. **Issue 1** (Onboarding i18n) — 10 min, pure fix.
3. **Issue 3** (ExitRemoveCard side effect) — 15 min, evita bug latente.
4. **Issues 5, 6, 9** (dead code/assets/ButtonDark) — 30 min de limpeza.
5. **Issue 4** (DS hex → tokens) — 1–2 horas, converte a vitrine em demo válida do sistema.
6. Onda B/C só depois de validar A em produção.
