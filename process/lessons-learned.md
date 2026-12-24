# URBS — Dev Guidelines & Lessons Learned

Documento técnico consolidando padrões, princípios e aprendizados acumulados no
projeto URBS Card Recharge Totem + Design System. **Ler antes de:**

- Iniciar sessão nova que vá mexer em tokens, componentes ou a11y
- Abrir PR que toque o design system ou o app do totem
- Debugar regressão visual / contraste / kiosk-truth
- Evoluir para novo componente ou fluxo do kiosk
- Escrever changelog / case study / documentação técnica do projeto

Escopo: **URBS apenas**. Padrões de outros projetos podem divergir — não
generalizar sem validação.

---

## 1. Princípios de arquitetura

### 1.1 Three-layer token architecture (primitive → semantic → component)

**Regra:** nenhum componente consome primitivo direto. Sempre via semântico.

```
primitive  →  --primitive-slate-550: #5E6F81;
semantic   →  --color-text-muted: var(--primitive-slate-550);
component  →  color: var(--color-text-muted);     /* componente consome AQUI */
```

**Por quê:** troca de paleta exige mudar 1 linha do semântico, não N componentes.
Adicionar novo primitivo não afeta nada em runtime até ser referenciado.

**Como aplicar:** ao criar token novo, perguntar "qual é a intenção?" (muted /
strong / accent) — se não souber a intenção, provavelmente é primitivo, não
semântico.

### 1.2 Source of truth hierarchy

Quando artefatos divergem, a ordem de precedência é:

```
1. App real (.tsx do totem)        ← source of truth absoluta
2. Design System HTML               ← referência secundária
3. Scripts Figma / markdown docs    ← última camada, ajustam às duas acima
```

**Por quê:** o que usuário vê no kiosk é o que importa. DS e Figma servem ao
produto, não o contrário.

**Como aplicar:** se DS HTML diverge do app, **app vence** e HTML+scripts se
ajustam. Registrar o diff como issue no DS, não como "feature" nova.

### 1.3 Escape hatches em componentes de sistema

Todo componente de design system tem 1 prop de escape pra casos onde o sistema
não serve.

**Exemplo real:** `ComponentPreview` tem `noStageReset?: boolean`. Default é
aplicar kiosk-truth reset; `noStageReset` opta fora pra catálogos de token
(Spacing, Elevation) que não são previews de componente real.

**Por quê:** regra sem exceção documentada vira workaround não-rastreável. Prop
nomeada ≫ classe `utility-override-hack`.

**Como aplicar:** ao descobrir um caso que não encaixa no comportamento padrão,
(a) verificar se é exceção real ou bug de uso, (b) se exceção, criar prop
nomeada com default seguro, (c) documentar no PropsTable.

---

## 2. Accessibility playbook

### 2.1 Target e stance

- **Target:** WCAG 2.1 AA (4.5:1 texto normal, 3:1 texto grande ≥18pt ou ≥14pt
  bold, 44×44px touch targets)
- **Stance URBS:** aceitar exceções documentadas quando brand é product-level
  decision. **Nunca** alterar brand sem consulta; **sempre** alterar token
  mapping quando docs-site pode divergir do produto.

### 2.2 Kiosk-truth vs docs-site pattern

Quando docs mostra componente real do produto, tensão aparece: o docs precisa
passar AA pra ter crédito; o preview precisa mostrar a verdade do kiosk.

**Solução:** CSS attribute selector isola o stage.

```css
/* docs-site: AA-safe */
:root {
  --color-text-muted: var(--primitive-slate-550);   /* 5.08:1 on white */
}

/* preview stage: kiosk-truth reset */
[data-preview-stage],
[data-stage] {
  --color-text-muted: var(--primitive-slate-400);   /* 2.36:1 — kiosk original */
}
```

**Por quê:** mesma CSS var, dois valores conforme escopo. Preview renderiza
idêntico ao produto; resto do docs passa AA.

**Como aplicar:** qualquer token semântico que falhar AA no docs mas precisar
bater o produto no preview recebe override via `[data-preview-stage]`.

### 2.3 aria-hidden vs inert

**Nunca** usar `aria-hidden="true"` em ancestor de elemento focável. Quebra
WCAG 4.1.2 e axe reporta como `aria-hidden-focus`.

```tsx
// ❌ Errado — elementos dentro continuam focáveis via Tab
<div aria-hidden={!isOpen}>
  <button>Fechar</button>
</div>

// ✅ Certo — inert remove do tab order E da a11y tree
<div inert={!isOpen ? '' : undefined}>
  <button>Fechar</button>
</div>
```

**Por quê:** `aria-hidden` esconde do screen reader mas não do teclado → usuário
de teclado tabula pra nada. `inert` faz ambos.

### 2.4 Label in Name (WCAG 2.5.3)

`aria-label` deve **começar** com o texto visível. Não substitui, complementa.

```tsx
// ❌ Errado — "Português" não aparece visível
<button aria-label="Português">PT</button>

// ✅ Certo — começa com "PT" visível, estende com nome completo
<button aria-label="PT Português">PT</button>
```

**Por quê:** usuário de voice control fala o que vê ("click PT"). Se aria-label
não começa com "PT", comando falha.

### 2.5 Touch target ≥44×44px

**Sempre** aplicar em elementos interativos que possam ser tocados (mobile,
tablet, kiosk touchscreen).

Truque Tailwind:
```html
<!-- Ícone visual 24px mas target 44px via padding -->
<button class="h-11 w-11 inline-flex items-center justify-center">
  <svg class="h-6 w-6" />
</button>
```

### 2.6 Quando aceitar exceção AA

Checklist antes de aceitar:

- [ ] Cor é brand-level decision (não DS decision)?
- [ ] Mitigação contextual existe (distância viewer, tamanho texto, ausência de
      alternativas ambíguas)?
- [ ] Darker variant ainda falha AA? (se passa, trocar sem pensar)
- [ ] Exceção tá documentada em `ACCESSIBILITY.md` com rationale e impacto?
- [ ] Próxima iteração de brand conhece o problema (registrado como
      recomendação)?

Se 4 de 5 sim → aceitar. Se não → consertar ou escalar.

---

## 3. Code patterns validados

### 3.1 CSS variable override via data attribute

```css
:root { --color-x: var(--primitive-a); }
[data-variant] { --color-x: var(--primitive-b); }
```

Filhos de `[data-variant]` consomem `--color-x` sem saber que foi trocado.
Pattern serve pra dark mode, preview stages, theme toggles, print, RTL.

### 3.2 Reading files em build (Astro/Vite)

```ts
// ❌ Errado — import.meta.url aponta pra dist/ no Vercel, arquivo não existe
import { readFileSync } from 'node:fs';
const content = readFileSync(new URL('./file.md', import.meta.url), 'utf8');

// ✅ Certo — ?raw é resolvido em build, virou string no bundle
import content from './file.md?raw';
```

**Por quê:** `fs` em SSR/SSG depende de paths absolutos do fs real. `?raw` é
transformação de build-time do Vite, funciona em dev e prod.

### 3.3 Astro frontmatter gotchas

**Triple-dash dentro de template literal quebra parser:**
```astro
---
const changelog = `
## 1.0.0 — 2026-04-22
---                            /* ← parser vê isso como fim do frontmatter */
Lista de mudanças
`;
---
```

Solução: mover pra `.ts` externo e importar.

**Multi-line `export type union` quebra esbuild:**
```ts
// ❌ Bug conhecido Astro 5.x
export type Variant =
  | 'primary'
  | 'secondary'
  | 'ghost';

// ✅ Colapsa na mesma linha
export type Variant = 'primary' | 'secondary' | 'ghost';
```

### 3.4 Prop com escape hatch default-safe

```astro
---
export interface Props {
  noStageReset?: boolean;   // default false — comportamento padrão mantido
}
const { noStageReset = false } = Astro.props;
---
<div data-preview-stage={noStageReset ? undefined : previewId}>
  <slot />
</div>
```

**Regra:** escape hatch tem default que preserva comportamento atual. Adicionar
a prop **nunca** quebra call sites existentes.

---

## 4. Trade-offs recorrentes (framework de decisão)

### 4.1 Docs-site aesthetic vs kiosk-truth

| Situação | Decisão |
|---|---|
| Token de texto secundário falha AA no docs | Mudar token no docs + reset no preview stage |
| Cor de brand (CTA, accent) falha AA no preview | Aceitar exceção, documentar em ACCESSIBILITY.md |
| Componente usa hardcoded hex em vez de token | Corrigir (sempre) |
| Preview mostra estado "broken" intencionalmente | Flag `noStageReset` ou variant dedicada |

### 4.2 Brand color vs WCAG AA

```
Quanto muda? → Custo                           → Decisão
───────────────────────────────────────────────────────
1 token muda, mantém família                    Mudar agora
Mudança afeta logo/primary em todo produto      Escalar + documentar exceção
Passa AA só indo pra cor fora da identidade     Documentar exceção + recomendar
                                                 revisão no próximo ciclo brand
```

### 4.3 Fix bulk vs fix por tier

- **Tier 1 (root):** token, variável global, base reset → fixar primeiro sozinho
- **Tier 2 (component):** prop do componente base → fixar depois, valida Tier 1
- **Tier 3 (usage):** call site específico → fixar por último, casos edge

**Por quê:** fix de Tier 1 frequentemente resolve sintomas em Tier 2/3 sem
código novo. Começar por 3 gera retrabalho.

---

## 5. Workflow (como executar trabalho aqui)

### 5.1 Step-by-step com aprovação visual

1. Propor plano textual antes de executar
2. User aprova ("sim" / "pode seguir")
3. Executar 1 fix
4. User valida visualmente no browser
5. User confirma ("feito")
6. Commit
7. Próximo fix

**Nunca** agrupar 5 fixes em 1 commit sem validação intermediária. Se algo
regride, bissect fica inviável.

### 5.2 Git só na máquina com identidade real

Ambientes auxiliares (sandbox de sessão, CI de rascunho) não commitam:
preparam a mudança e o comando, e o commit sai da máquina do desenvolvedor.

**Nunca** commitar de um ambiente auxiliar. Motivo: git config, SSH keys,
hooks e branch state vivem na máquina do desenvolvedor — um commit feito
fora dela sai com identidade errada e ignora os hooks do repo.

### 5.3 Plan before execute

Qualquer task com mais de 1 arquivo ou 1 decisão arquitetural:

```
1. Diagnóstico: o que está acontecendo / o que quebrou
2. Root cause: por que
3. Opções: 2–3 caminhos com tradeoffs
4. Recomendação: qual e por quê
5. Aguardar "sim"
```

Task de 1 linha (rename, typo, import order) não precisa de plano formal.

---

## 6. Anti-patterns (não fazer)

- **`fs.readFileSync(import.meta.url)` em build Astro/Vite** — usar `?raw`
- **`aria-hidden` em ancestor de focável** — usar `inert`
- **Commit direto do sandbox** — sempre bloco de comandos pro user
- **Fix bulk sem validação intermediária** — 1 commit por fix, user valida
- **Hardcoded hex em componente** — sempre via token semântico
- **Mudar brand sem documentar** — ACCESSIBILITY.md é contrato, não opcional
- **Adicionar feature nova pra resolver bug** — consertar o existente primeiro
- **Script Figma como source of truth** — app > DS > script, nunca inverter
- **Multi-line `export type X = | A | B` em Astro** — colapsar ou mover pra .ts
- **Preview-stage reset faltando em kiosk real** — todo `ComponentPreview` que
  mostra produto real tem `data-preview-stage`
- **Traduzir conteúdo do DS automaticamente** — artefatos DS em inglês,
  exceto quando mostra UI real do kiosk (PT)

---

## 7. Lessons learned — Sessão 8 (2026-04-22)

### 7.1 Lighthouse surface varia por run

Audit retorna top N failing audits, mas quais N podem variar entre runs
conforme ordem de captura. Implicação: não declarar vitória no 1º run limpo —
rodar 2–3 vezes.

### 7.2 Brand verde #2ECE78 é incompatível com AA em fill + white text

2.06:1. Darker variant (#25A862) → 3.11:1 (ainda falha). Passar 4.5:1 exige
~#0A6A32, fora da identidade. **Decisão tomada:** aceitar, documentar, mitigar
por contexto (distância kiosk, tamanho botão, ausência de ambiguidade visual).

### 7.3 Convenção de famílias de cor em DS maduro

Observação validada: **green = primary CTA, teal = navigation/active state.**
Misturar famílias no mesmo componente (ex: sidebar com group header teal e
active state green) quebra leitura. Unificar por função.

### 7.4 Prop `noStageReset` é melhor que classe hack

Primeiro instinto foi criar utility class pra "cancelar" o reset. Prop
nomeada é mais rastreável, aparece no PropsTable, tem TS check.

### 7.5 Sequência "fix por camada" revela dívida escondida

Começar por Tier 1 (tokens) resolve 60% dos sintomas de Tier 2/3 sem código
extra. Fix de botão primário antes de token primário = retrabalho quase certo.

### 7.6 Exception documentation tem que preceder commit da exception

Se commit da aceitação de AA failure vai antes do ACCESSIBILITY.md atualizado,
vira tech debt invisível. Atualizar doc **no mesmo commit** ou **commit antes**
do fix.

---

## 8. Comandos de referência

```bash
# Lighthouse mobile completo (scores + failing audits)
cd lighthouse-run
node run.mjs

# Lighthouse detalhes (selectors + explicação de cada a11y audit)
node details.mjs

# Dev server do DS
cd design-system
npm run dev

# Build + preview local
npm run build && npm run preview
```

---

## 9. View Transitions & navegação cross-document (Astro 5)

Lições da Onda B1.5 / B1.6 — multi-page rollout com smooth navigation. A
combinação View Transitions API + Astro tem armadilhas; documentar as
escolhas que funcionaram aqui evita re-explorar em B2+.

### 9.1 Use View Transitions só pro container que faz "page swap"

**Regra:** dê `transition:name` apenas ao `<main>` (canvas central). Sidebar
e TopBar ficam **sem** name → caem no snapshot `root` → forçar `animation:
none` no root → swap instantâneo (sem fade).

**Por quê:** o cross-fade default da API afeta o root inteiro. TopBar e
Sidebar não precisam fade entre rotas (são chrome estável). Faz só o canvas
fade — visualmente lê como "conteúdo trocou", não "página inteira recarregou".

```astro
<main transition:name="docs-main" class="...">
  <slot />
</main>
```

```css
::view-transition-old(root),
::view-transition-new(root)  { animation: none; }
::view-transition-old(docs-main) { animation: ds-fade-out 200ms ... both; }
::view-transition-new(docs-main) { animation: ds-fade-in 220ms 200ms ... both; }
```

### 9.2 Sequential fade (out, depois in) > simultaneous cross-fade

Default browser é cross-fade simultâneo. Para o usuário percebe-se como "ghost
overlap" (duas páginas visíveis em half-opacity). **Sequencial** é mais limpo:
old fade → 0 (200ms) → new fade ← 0 (220ms com 200ms delay). Total ~420ms.

**Quando NÃO usar:** se a tela toda muda (ex: onboarding → home), cross-fade
default funciona. Sequencial é pra docs/SaaS onde o conteúdo muda mas o chrome
fica estável.

### 9.3 NUNCA use View Transitions API para "morph" de active-pill em sidebar

Tentei `transition:name="sidebar-active"` no `<a>` ativo. O browser fez
**cross-fade entre 2 snapshots** (old item e new item) em vez de slide. Resultado:
"ghost overlap" + pulo inicial + sensação de carregamento pesado.

**Solução correta (pattern Linear / Vercel docs):**

1. Um `<div id="sidebar-pill">` absoluto dentro do `<nav>`
2. CSS `transition: transform 240ms, width 240ms, height 240ms`
3. JS lê `offsetLeft / offsetTop / offsetWidth / offsetHeight` do link com
   `aria-current` e aplica via `style.transform = translate3d(...)`
4. Slide 100% previsível, GPU-acelerado, sem snapshot weirdness

**Critério:** se o que você quer animar é position/size de UM elemento que
existe nas duas páginas, use CSS transition direto. View Transitions é para
quando o **conteúdo inteiro de uma região muda** (canvas).

### 9.4 `transition:persist` no Sidebar resolve "pill resetando"

Sem persist, o `<aside>` é recriado cada navegação → `<div id="sidebar-pill">`
volta a `transform: translate3d(0,0,0)` (canto superior esquerdo) por 1 frame
antes do JS recalcular → usuário vê pulo.

**Fix:**

```astro
<aside transition:persist="docs-sidebar">
```

Implicação: SSR não re-renderiza o sidebar entre rotas. **JS precisa fazer
o trabalho do SSR** para active state:

```ts
function refreshActiveLink() {
  const currentPath = norm(window.location.pathname);
  links.forEach((link) => {
    const active = currentPath === norm(link.dataset.href);
    link.toggleAttribute('aria-current', active);
    link.classList.toggle('text-accent-text', active);
    link.classList.toggle('font-medium', active);
    link.classList.toggle('text-fg-muted', !active);
  });
}
document.addEventListener('astro:after-swap', () => {
  refreshActiveLink();
  positionPill(true);
});
```

### 9.5 Re-attach event listeners em `astro:page-load` (ou `astro:after-swap`)

View Transitions **não disparam** `DOMContentLoaded` em navegações
subsequentes. Scripts que só rodam uma vez no primeiro load se referem a
nodes detached em pages seguintes (silent no-op).

**Padrão**: registrar handlers em `astro:page-load` (ou `after-swap` se
precisa do DOM novo já em place). Usar flag em dataset para evitar
double-bind quando elemento persiste:

```ts
function attachThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn || btn.dataset.themeBound === '1') return;  // idempotente
  btn.dataset.themeBound = '1';
  btn.addEventListener('click', () => { /* ... */ });
}
attachThemeToggle();
document.addEventListener('astro:page-load', attachThemeToggle);
```

### 9.6 Theme init precisa rodar em `astro:after-swap` também

Inline `<script is:inline>` no head roda na primeira load. Em view transitions,
o head é parcialmente substituído pelo Astro — `html.dark` pode ser perdido
em algumas configurações de plataforma. **Re-aplicar** em cada swap:

```ts
function apply() {
  const stored = localStorage.getItem('theme');
  document.documentElement.classList.toggle('dark', stored === 'dark');
}
apply();
document.addEventListener('astro:after-swap', apply);
```

### 9.7 `scrollbar-gutter: stable` no `<html>` evita salto horizontal

Páginas que cabem em viewport (ex: typography com 6 specimens) **não** têm
scrollbar; páginas longas (ex: colors com 30+ swatches) têm. Sem reservar
espaço, `mx-auto` centraliza diferente entre as duas → eyebrow vai 8-17px
pra direita em pages curtas.

```css
html {
  scrollbar-gutter: stable;
}
```

### 9.8 Title nas rotas: passar só o nome da página

`DocsLayout` já compõe `${title} · URBS DS`. Foundation pages devem passar
apenas `title="Colors"`, **não** `"Colors · URBS DS"` — senão duplica para
`Colors · URBS DS · URBS DS`.

### 9.9 Trailing slash + `Astro.url.pathname` — sempre normalizar

Vercel pode servir `/foundations/colors` ou `/foundations/colors/`
inconsistentemente. Comparações `currentPath === item.href` falham silenciosamente.

```ts
const norm = (p: string) => (p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p);
const isActive = norm(currentPath) === norm(item.href);
```

Aplicar **em ambos** os lados da comparação (path e href).

### 9.10 Custo total da animação cross-page (referência)

- ClientRouter (Astro): ~15.4 KB JS / 5.3 KB gzip
- Pill controller: ~50 linhas inline no Sidebar.astro (sem deps)
- View transition keyframes: 6 linhas CSS no globals
- Total: ~5.5 KB gzip por uma UX cross-document fluida tipo Linear

---

## 10. i18n bilíngue PT-BR (Sessão 21 / s86, 2026-07-11)

O site ganhou versão PT-BR completa (19 páginas). Abordagem e armadilhas:

### 10.1 i18n nativo do Astro, mínimo — sem framework de tradução
`astro.config` com `i18n: { locales: ['en','pt-br'], defaultLocale: 'en',
routing: { prefixDefaultLocale: false } }`. **As 19 URLs EN ficam intactas**
(critério de aceite); PT são páginas físicas autoradas em `src/pages/pt-br/`
(mesma estrutura, cópia traduzida). Não há fallback routing — cada página PT
existe de verdade. Um dicionário minúsculo (`src/i18n/ui.ts`, ~25 chaves) cobre
SÓ o shell compartilhado (TopBar/Sidebar/Drawer/ThemeToggle/CodeBlock/ColorTile/
ComponentPreview/PageHeader/PropsTable/footer); conteúdo de página vive na
própria página PT, nunca chaveado.

### 10.2 O switcher precisa de `data-astro-reload`
A sidebar é `transition:persist`. Um link de troca de língua com view-transition
soft carregaria o shell da língua ANTERIOR na página nova. Os links EN/PT do
switcher levam `data-astro-reload` (full-document navigation) — obrigatório
sempre que a navegação cruza a fronteira de locale com shell persistido.

### 10.3 Regra "demo-string fica EN"
Strings renderizadas DENTRO de um preview de componente (specimen de tipografia,
labels de exemplo do kiosk como "Available balance", "Verifying payment",
"Banknote accepted") são conteúdo ilustrativo do produto — **ficam em EN nas duas
línguas** pra o showcase ser idêntico entre locales. Só o texto documental
(lede, caption, PreviewSpec labels, prosa) traduz. Armadilha real: o agente de
typography traduziu os 6 specimens ("Saldo disponível"…), criando inconsistência
direta com o demo do balance-pill que manteve "Available balance". Revertido.
Corolário já conhecido: os aria-labels JÁ em PT do numpad ("Vírgula","Apagar")
são strings do produto trilíngue — não tocar.

### 10.4 Nunca traduzir: token/hex/tipo/código/nome-de-tela
`--color-bg`, `green-400`, `#2ECE78`, `'primary' | 'secondary'`, class names,
conteúdo de `<script>`, nomes de componente/tela (ValueSelection, ScreenSaver).
Termos UX/DS ficam EN por política (tokens, foundations, hover, ghost, kiosk,
surface, preview…). Colunas localizadas nos data files via campo paralelo
(`rolePt`, `descriptionPt`, `notePt`, `labelPt`) — o EN não muda, o componente
resolve por locale; diff mínimo e o checker consegue comparar as duas colunas.

### 10.5 Checker de paridade estrutural ≠ review de qualidade
`scripts/check-i18n-parity.py` compara `dist/` vs `dist/pt-br/`: órfãos de rota
(2 direções), estrutura de tags idêntica por par, e `lang`/canonical/hreflang
por par. Isso pega drop de `<em>`, seção faltando, head errado — mas NÃO pega
qualidade de tradução (prosa deixada em EN, token traduzido por engano). Os DOIS
passes são necessários: checker estrutural no build + review adversarial de
tradução (s86 rodou 19 agentes, 1 por página → 24 achados, revertidos os reais).
Mesma lição da s85 (scanner ≠ leitura narrativa), agora aplicada a tradução.

### 10.6 hreflang + sitemap saem de graça
`@astrojs/sitemap` com bloco `i18n` emite `xhtml:link` alternates recíprocos por
par traduzido automaticamente (verificar no output: 38 URLs, 76 alternates).
BaseLayout monta o trio hreflang (en-GB / pt-BR / x-default) + canonical por
língua via `localePath()`. Verificar o sitemap buildado, não confiar.

---

## 11. A documentação diz a verdade do protótipo (2026-12-24, PRs #38 e #39)

### 11.1 Protótipo não é produção
O site dizia "production app" e "shipped" sobre um protótipo que nunca foi
instalado. Regra: a home e os guias dizem o estado real (projeto independente,
não oficial, nunca instalado). Antes de publicar, procurar `production`,
`shipped`, `live` e `in use` no texto visível, em EN e PT.

### 11.2 Catálogo se confere contra o código, não contra a lista
A página de ícones mostrava seis que nenhuma tela usa e não tinha três que o
protótipo usa. Regra: a lista sai dos imports de `urbs-totem/src`. Agora são 15.

### 11.3 A demonstração usa a mesma conta do protótipo
O teclado de valores vendia passagem inteira, com tarifa antiga. Regra: mudou
tarifa ou cálculo no protótipo, mudar aqui no mesmo dia. A tarifa é valor
público: conferir na fonte e anotar a data (R$ 5,90 a partir de janeiro de 2027).

### 11.4 Exceção de contraste aparece onde a cor aparece
A página de cores dizia que o verde da marca não era usado em texto, e ele está
nos botões e no saldo. Regra: a exceção fica escrita na própria página, com o
conserto ao lado. O valor é 2,0556 contra branco: arredondado, 2,06; o axe corta
e mostra 2,05. Os dois estão certos.

### 11.5 Script que procura uma frase tem que parar quando ela some
`build-public-mirror.py` inseria uma nota no README procurando a frase de aviso.
A frase mudou e a nota sumiu da cópia pública, sem erro. Agora o script para.
Regra: toda âncora de texto em script tem `assert`; e, antes de trocar uma frase
do README, procurar por ela em `scripts/`.

### 11.6 Falha de contraste se compara com a lista de exceções
O axe acusava o teclado, o saldo e outros textos, e tudo parecia aberto. Parte
já era exceção escrita em `ACCESSIBILITY.md`; outra parte ninguém tinha
registrado (aviso de saldo baixo, aviso de nota rasgada, etapas do
processamento). Regra: cada falha ou está na lista, com o motivo, ou se corrige.
O axe também não mede texto sobre foto ou fundo translúcido: esses se conferem
na conta, com a cor de verdade do fundo.

### 11.7 Trocou o token no componente, procurar o nome antigo nas páginas
O saldo baixo passou a usar `--color-error-text`, e a ficha da página continuou
dizendo `--color-error`, nas duas línguas. Nenhum teste acusa isso. Regra: depois
de trocar um token, `grep` do nome antigo em `src/pages`.

---

## 12. Quando evoluir este documento

- Ao encontrar padrão novo que se repetiu ≥2x → adicionar seção
- Ao tomar decisão arquitetural não-óbvia → adicionar ao Trade-offs
- Ao cair na mesma armadilha 2x → adicionar ao Anti-patterns
- Ao validar boa prática que antes era "achismo" → mover pra Princípios

Documento vivo. Se uma seção nunca é consultada em 3 sessões seguidas, avaliar
se ainda serve.
