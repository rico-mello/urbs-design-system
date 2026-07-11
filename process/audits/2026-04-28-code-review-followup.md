# Code Review — Follow-up

**Data:** 2026-04-28 · **Escopo:** verificação do estado dos 12 issues do [audit de 2026-04-22](./2026-04-22-code-review.md) · **Modo:** zero edição de código (só auditoria)

---

## Summary

Dos 12 issues do code-review original (2026-04-22), **9 já foram resolvidos** em commits subsequentes do app + a migração de tokens da sessão 9 do DS, **2 permanecem pendentes** (#8 SplashLoader inline `<style>`, #12 Processing.tsx race em timersRef), e **1 é aceito como mock** (#10 HomeBalance "14:30" — prototype scope).

A "dívida de arquitetura de estilos" diagnosticada (sumário do audit original) foi essencialmente eliminada:

- **App** consome agora `tokens.css` unificado via `import` direto + `@theme inline` (commit `816d462` da sessão 9). O hex inline foi varrido das 11 telas + Button + TopBar (`9a1afa6`, `52b126a`, `dbe7b18`).
- **DS** zerou os hex arbitrários (`text-[#...]` / `bg-[#...]`) no diretório `src/pages/` — checagem por grep retorna 0 ocorrências em 28-04. Onda A (sessão 9) consolidou tudo em tokens semânticos.
- **Single source of truth** dos tokens estabelecida via `design-system/scripts/sync-tokens.ps1` — DS é canonical, app consome cópia idempotente (SHA256-checked).

Pendências restantes (#8 e #12) são pequenas e bem definidas — candidatas naturais pra Onda E (cleanup).

---

## Status table

| # | Issue original | Status | Resolução / nota |
|---|----------------|--------|------------------|
| 1 | Onboarding.tsx — i18n dict paralelo | ✅ Resolvido | `567368c fix(onboarding): consume global labels instead of inline dict` |
| 2 | Button.tsx — hex literais | ✅ Resolvido | `dbe7b18 refactor(button): replace inline hex with CSS vars` + `9a1afa6` |
| 3 | ExitRemoveCard.tsx — side effect em setState updater | ✅ Resolvido | `e172d23 fix(exit-remove-card): move side effects out of setState updater` |
| 4 | DS index.astro — 92 hex arbitrários | ✅ Resolvido | Sessão 9 Onda A (tokens semânticos) + multi-page split (B1-B3). Verificação 28-04: zero `text-[#` / `bg-[#` em `src/pages/`. |
| 5 | App.css — dead code (184 linhas template Vite) | ✅ Resolvido | `d85db19 chore: remove dead code, orphan assets and vercel CLI from deps` — arquivo não existe mais |
| 6 | Assets órfãos (~3.8MB PNG + react.svg + vite.svg) | ✅ Resolvido | `d85db19` — confirmado por `ls`: `banknotes.png`, `urbs-background.png`, `hero.png`, `react.svg`, `vite.svg` ausentes. Restam só os assets em uso (.webp + .svg de pagamento/locale/logo). |
| 7 | vercel CLI em `dependencies` do app | ✅ Resolvido | `d85db19` — confirmado em `package.json` 28-04: vercel não aparece em deps nem devDeps. |
| 8 | SplashLoader.tsx — `<style>{...}</style>` inline duplica por mount | ⏳ **Pendente** | Arquivo ainda contém `<style>{`@keyframes splash-spin ...`}</style>` no JSX (linhas 49-54). Fix: mover keyframes pra `index.css` global. |
| 9 | ButtonDark — export sem uso | ✅ Resolvido | `Button.tsx` 28-04 só exporta `Button`. Grep por `ButtonDark` em `src/` = 0 ocorrências. |
| 10 | HomeBalance.tsx:82 — `"14:30"` hardcoded | ⚠️ **Aceito como mock** | Linha atual: `{t.yesterday} {t.at} 14:30` — comportamento intencional pra protótipo de portfolio (transação fictícia). Não é bug. |
| 11 | TopBar.tsx — `fontFamily: F` repetido 5× | ✅ Resolvido | `52b126a refactor(topbar): replace inline hex with CSS vars, drop redundant fontFamily` + `5a33d1c refactor(inline): remove fontFamily: F across components` |
| 12 | Processing.tsx — race em `timersRef.current.push` aninhado | ⏳ **Pendente** | Linhas 24-29: `setTimeout` interno faz `timersRef.current.push` dentro do callback de outro `setTimeout`. Se desmontar APÓS outer fire mas ANTES inner expirar, inner timer não é cleared (entra em ref vazio pós-cleanup) → `goTo('confirmation')` chamado em componente desmontado. Fix: declarar todos os timers no escopo do useEffect e mandar pro ref de uma vez, sem nesting. |

---

## Mudanças arquiteturais não previstas no audit original

O audit de 2026-04-22 fotografou um momento anterior à grande reorg da sessão 9. Itens do "Structure Map" e "Suggestions" desatualizados:

### Structure Map — desatualizado
- DS migrou para **Tailwind v4** com `@tailwindcss/vite` plugin. `tailwind.config.mjs` foi **deletado**; mapping vive em `@theme inline { ... }` dentro de `src/styles/globals.css`.
- DS deixou de ser monolítico: `src/pages/index.astro` reduzido de 1140 → **115 linhas** (apenas hero + 3 nav cards). 19 rotas separadas em `/foundations/*`, `/components/*`, `/resources/*`.
- App migrou para **Tailwind v4** também e consome `tokens.css` (cópia sincronizada do DS via `npm run sync-tokens`).

### Suggestions — parcialmente endereçadas
- "Consolidar `urbs-totem/src/index.css @theme` com `design-system/src/styles/tokens.css`" → **resolvido** via script de sync (PowerShell, idempotente, SHA256-checked). DS é source of truth, app consome.
- "Extrair seções do index.astro pra componentes" → **resolvido por estrutura melhor**: multi-page com 19 rotas dedicadas substitui o monolito; cada rota hoje vive em ~60-200 linhas próprias.
- "Adotar `clsx` ou `classnames` pros Sets state-based" → **não endereçado**. Não é bloqueante; o pattern atual de Sets + ternários funciona.
- "Teste visual de regressão (Playwright)" → **não endereçado**. Out of scope pra portfolio piece.
- "Lint regra zero hex fora de tokens.css" → **não endereçado** explicitamente, mas a disciplina foi exercida via grep checks. ESLint rule poderia formalizar; baixa prioridade.
- "Lazy-load do framer-motion por tela" → **não endereçado**. Bundle ainda inclui framer-motion completo.

### Performance — referência pendente de revalidação
- Audit original cita Lighthouse 100/96/100/91 (sessão 7).
- Após Ondas 9 (multi-page split, view transitions, sidebar pill) **não houve nova medida Lighthouse**. Esperado pequeno custo do ClientRouter (~5KB gzip), compensado pelo dead-code removal. **Re-medição = trabalho da Onda E**.

---

## Verdict

O code-review de 2026-04-22 cumpriu sua função: pautou as Ondas 8-9 do DS e os refactors do app. A dívida de estilos está extinta. Restam **2 fixes técnicos pequenos (#8, #12)** e **1 mock aceito (#10)** — sem bloqueio pra demo, sem urgência, mas vale incluir na próxima janela de cleanup.

### Próximos passos (entram na Onda E)
1. Mover keyframes do `SplashLoader.tsx` pra `index.css` global (~5 min)
2. Refatorar `Processing.tsx useEffect` pra eliminar setTimeout aninhado (~10 min)
3. `npm audit` em ambos os repos — investigar caso a caso, **sem `--force`**
4. Lighthouse benchmark final em `urbs-card-recharge-totem.vercel.app` + `urbs-design-system.vercel.app`

### Não entram em E (decisão deliberada)
- HomeBalance "14:30" hardcoded → permanece como mock pra realismo de protótipo
- Lint rule zero-hex → benefício marginal pro estado atual (já zero)
- Playwright visual regression → out of scope pra portfolio piece
- Lazy-load framer-motion por tela → otimização real só vale se Lighthouse pré-E flagrar
