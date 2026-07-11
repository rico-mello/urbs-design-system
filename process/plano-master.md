# URBS Card Recharge Totem — Plano Master
**Última atualização:** 16 abril 2026 — Sessão 6

## Links Rápidos
| Recurso | URL |
|---------|-----|
| Deploy (Vercel) | https://urbs-card-recharge-totem.vercel.app/ |
| GitHub | https://github.com/rico-mello/urbs-card-recharge-totem |
| Código fonte | repo `urbs-totem` (workspace local) |
| Design System | este repo (v1 era um `index.html` único, hoje superseded) |

---

## Visão Geral
Redesign completo do totem de recarga de cartão-transporte da URBS (Curitiba). Análise heurística + redesign Figma + design system + protótipo navegável em código + case study para portfólio.

**Stack código:** React 19 + Vite + TypeScript + Tailwind v4 + Framer Motion + Font Awesome
**Resolução:** 1920×1080 (Full HD landscape)
**i18n:** PT / EN / ES

---

## Estrutura do Arquivo Figma
**Estado atual:** 1 página existente

| Página | Status | Conteúdo |
|--------|--------|----------|
| `Old 2019` | ✅ existente | Design original (referência, não tocar) |
| `Design System` | 🔜 criar | 5 frames: Foundation · Assets · Components · Layouts · Tokens |
| `Screens & User Flows` | 🔜 criar | 11 telas redesenhadas + diagrama de fluxo |

### Página "Design System" — estrutura de frames
| Frame | Conteúdo |
|-------|----------|
| `Foundation` | Colors (3 camadas) · Typography · Spacing · Radius · Shadows |
| `Assets` | Logo URBS dark/light · Flags · Card SVG · Banknotes · Iconografia FA6 |
| `Components` | Button (3 variantes × 3 sizes × states) · TopBar · Balance Pill · Language Btn · Exit Btn · Payment Card · Processing Step · Transaction Item |
| `Layouts` | split-layout · centered-layout · dark-layout · diagrama de scaling |
| `Tokens` | Tabela completa Primitive → Semantic → Component · CSS vars · JSON export |

### Página "Screens & User Flows" — estrutura de frames
| Frame | Tela | Layout |
|-------|------|--------|
| `01 · ScreenSaver` | Idle attract loop + ripple | dark-layout |
| `02 · Onboarding` | Insert card prompt + animation | split-layout |
| `03 · HomeBalance` | Saldo + atividade | centered-layout |
| `04 · ValueSelection` | Presets + numpad | split-layout |
| `05 · PaymentMethod` | Cash vs Card | centered-layout |
| `06 · CashInstructions` | Banknotes image + steps | split-layout |
| `07 · BanknoteDeposit` | Live feed + target | split-layout |
| `08 · CardPaymentInstructions` | POS + brand logos | split-layout |
| `09 · Processing` | 3-step animation | centered-layout |
| `10 · Confirmation` | Success + summary | centered-layout |
| `11 · ExitRemoveCard` | Card eject animation | split-layout |
| `User Flow` | Diagrama completo do fluxo | — |

---

## Status das Etapas

### ✅ ETAPA 1 — Design Critique & Análise Heurística
**Status: CONCLUÍDA** (Sessão 1 — 15 abril 2026)
- Auditoria 11 telas do design 2019 via 8 lentes Practical UI
- WCAG 2.1 AA + mapa de problemas priorizado
- **Output:** `ETAPA-1-DESIGN-CRITIQUE.md`

---

### 🔜 ETAPA 2 — Redesign no Figma
**Status: PENDENTE — próxima etapa**

O redesign já existe em código (Sessões 2–5). O trabalho aqui é **retroalimentar o Figma** com o resultado visual do protótipo, estruturando tudo para colaboração em equipe.

**Plano de execução:**
1. Criar página `Design System` com 5 frames (Foundation → Tokens)
2. Criar página `Screens & User Flows` com 11 frames de tela + User Flow
3. Para cada tela: screenshot do protótipo → recriar/importar no Figma como frame 1920×1080
4. Definir componentes Figma com variants e auto-layout (Button, TopBar, Cards)
5. Aplicar tokens de cor e tipografia como Figma Styles/Variables

**Método de trabalho:**
- Um frame por vez (ou um bloco por sessão)
- Screenshot do Vercel → referência visual para cada tela
- Começar pela página Design System (tokens primeiro), depois Screens

---

### ✅ ETAPA 3 — Design System
**Status: CONCLUÍDA em código** (Sessões 3–6)
- Tokens em `index.css` + componentes React reutilizáveis
- Página HTML standalone: `design-system/index.html`
- Etapa 2 inclui transposição desse sistema para o Figma

---

### ✅ ETAPA 4 — Protótipo Navegável em Código
**Status: CONCLUÍDA** (Sessões 2–5)

11 telas, deploy Vercel, i18n PT/EN/ES, WCAG 2.1 AA, idle timer, animações Framer Motion.

| Tela | Status |
|------|--------|
| ScreenSaver | ✅ Ripple + idle 30s |
| Onboarding | ✅ Card insert animation |
| HomeBalance | ✅ Balance + low state |
| ValueSelection | ✅ Presets + numpad + min fix |
| PaymentMethod | ✅ Radio ARIA |
| CashInstructions | ✅ Banknotes img + mini preview |
| BanknoteDeposit | ✅ Live feed + greedy algo |
| CardPaymentInstructions | ✅ Brand logos |
| Processing | ✅ 3-step animation |
| Confirmation | ✅ applyTopUp guard |
| ExitRemoveCard | ✅ Mirror card-eject |

---

### ❌ ETAPA 5 — Case Study para Portfólio
**Status: NÃO INICIADA — depende da Etapa 2**

Narrativa end-to-end: Context → Problem → Research → Analysis → Redesign → Design System → Prototype → Results → Reflection.
Formato e audiência a definir.

---

## Decisões Técnicas Registradas
| Decisão | Motivo |
|---------|--------|
| Etapa 2 retomada no Figma | Colaboração em equipe requer arquivo Figma estruturado |
| Redesign via retroalimentação | Design já existe em código — Figma recebe o resultado, não o processo |
| Tailwind v4 + inline styles | Layout via Tailwind, tokens via inline styles (type-safe) |
| Math.max scaling | Fill sem letterboxing em qualquer tela |
| TopBar position:fixed | Fora do viewport escalado |
| applyTopUp + useRef guard | Evita duplo crédito no strict mode |
| AnimatePresence initial={false} removido | Fix bug de ripple |
| PRESETS[0].price como MIN_VALUE | Fix canContinue para 1 ticket (R$4,70) |

---

## Regras de Trabalho
- Um fix/frame por vez, validar antes de avançar
- Editar código sempre no repo `urbs-totem` (nunca na pasta de referência do design legado)
- App mobile = projeto separado (fora do escopo)
- Logo dark = fundo escuro (`#B1FFFA`), logo light = fundo claro (`#526679`)
- Toda documentação em inglês
- Não tocar na página `Old 2019` (referência)

---

## Próximos Passos (Etapa 2)
1. **Criar página `Design System`** → frame Foundation primeiro (cores + tipografia)
2. **Criar página `Screens & User Flows`** → todos os 11 frames vazios primeiro, depois preencher
3. Definir Figma Styles para cores e tipografia
4. Criar componentes com variants (Button, TopBar)
5. User Flow diagram (FigJam ou frame dedicado)
