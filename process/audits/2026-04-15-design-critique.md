# CRITÉRIO DE DESIGN — URBS Card Recharge Totem
## Análise Completa de 11 Telas — Recomendações para Redesenho

**Data:** 15 de abril de 2026  
**Versão Analisada:** Design 2019  
**Especificações:** 1920×1080 landscape (Full HD)  
**Locais:** 11 telas de interação do totem de recarga  

> **Proveniência:** o "Design 2019" analisado aqui é o trabalho original e
> publicamente documentado do time do projeto (Dribbble/ZeroHeight público;
> créditos no [case](https://ricomello.design/case-04-urbs-totem)). Esta
> crítica abre um estudo independente de redesign — não é material interno
> da URBS. Os papéis de produto citados adiante (PO, Design Lead) enquadram
> o exercício como ele rodaria dentro de um time real; são hipotéticos.

---

## RESUMO EXECUTIVO

A interface atual apresenta **contradições arquiteturais fundamentais**, **inconsistências visuais sistêmicas** e **riscos críticos de acessibilidade**. O fluxo Welcome → Onboarding é redundante (ZeroHeight afirma que card insertion é o gatilho, não touch na tela). Não há sistema de design implementado (sem color tokens, text styles, ou componentes reutilizáveis). A reorganização de 3-4 telas e a implementação de design system são obrigatórias antes de qualquer produção.

**Problemas que impedem shipping:**
- Fluxo contraditório (Welcome vs Onboarding)
- Acessibilidade: contraste insuficiente, indicadores apenas em cor
- Sem reusabilidade (tudo manual, sem componentes)
- Inconsistências de layout e navegação

---

## MAPA DE TELAS — PRINCIPAIS PROBLEMAS

| Tela | Nome | Problemas Críticos | Prioridade |
|------|------|--------------------|-----------|
| 8:224 | Screen Saver / Welcome | Contradição com Onboarding; seletor de idioma ilegível | 🔴 |
| 8:240 | Onboarding / Insert Card | Redundante com Welcome; talvez seja a tela REAL de início | 🔴 |
| 13:10 | Home / Balance | Hierarchy confusa (greeting vs balance); falta ícones em avisos | 🟡 |
| 17:790 | Value Selection | Excesso de informação; tabela de tickets vs keypad competem | 🟡 |
| 16:405 | Payment - Selection | Design OK, mas estado selecionado é sutil | 🟢 |
| 231:98 | Payment - Card Highlighted | Redundante com 16:405; considerar merge | 🟡 |
| 17:10 | Cash Instructions | Layout OK; tipografia poderia melhorar | 🟢 |
| 17:481 | Banknote Deposit | Checkbox inadequado para touchscreen; layout assimétrico | 🔴 |
| 19:401 | Card Machine Instructions | Layout OK; contraste de imagem questionável | 🟢 |
| 19:621 | Confirmation / Success | Hierarchy invertida (Print ≠ New Top-up); CTAs confusos | 🟡 |
| 19:1021 | Exit / Thank You | "Não esqueça seu cartão" deveria ser MAIS proeminente | 🟡 |

---

## ANÁLISE POR LENTE CRÍTICA

### LENTE 1: RISCOS DE USABILIDADE

#### 🔴 CRÍTICO

**Contradição Welcome vs Onboarding**
- Welcome screen: "Touch the screen to start" + seletor de idioma
- Onboarding screen: "Insert your Transport Card" (o gatilho real)
- **Problema:** ZeroHeight doc afirma explicitamente que eliminaram o conceito "Press Start" → card insertion É o início
- **Impacto:** Usuários confundidos sobre o primeiro passo; pode causar erros de operação
- **Ação:** Definir com clareza: Welcome é screensaver (só depois de inatividade) OU remover totalmente; Onboarding é tela de boas-vindas pós-card-insertion
- **Risco Legal:** Se Welcome não funcionar como esperado (touch lento, sensor impreciso), usuario fica preso

**Seletor de Idioma — Ilegibilidade**
- Tiny flag icons + text abbreviations (PT/EN/ES) em dark background
- Opacity 30% em dark grey (#000 a 0.3 alpha)
- **Problema:** Contraste falha; a ~60cm de distância (uso em totem), este elemento é invisível
- **Impacto:** Usuários não conseguem trocar idioma; barreira de acesso para estrangeiros
- **Ação:** Tamanho mínimo 48×48px; contraste ≥4.5:1; considerar layout em cascata (não inline)

**Advertência de Crédito Insuficiente — Só Cor**
- "Not enough credits for 1 ticket" em vermelho (#c8414b), texto pequeno (~16px em 1920px)
- **Problema:** Daltonismo (1 em 12 homens não vê vermelho); contraste pode falhar para baixa-visão
- **Ação:** Adicionar ícone (⚠️ ou 🚫) + padrão hachura na cor de fundo
- **Risco Legal:** Viola WCAG 2.1 AA (Use of Color)

**Checkbox no Banknote Deposit**
- "Leave change as credit" como checkbox comum (~16×16px visual)
- **Problema:** Touchscreen requer mínimo 44×44px (iOS) ou 48×48px (Material); checkbox é muito pequeno; fácil de tocar errado
- **Ação:** Converter para Toggle Switch (altura 48px); labels bilaterais (ON/OFF) explícitos

#### 🟡 IMPORTANTE

**Onboarding: Duração de Permanência**
- Tela de instrução "Insert your Transport Card" — por quanto tempo fica visível?
- Se usuário inserir card rápido (em 2s), essa tela já fechou?
- **Ação:** Documentar timeout; considerar confirmação visual de card detectado antes de avançar

**Fluxo Value Selection: Descobribilidade de "Other"**
- Tabela de tickets (+1 a +10) toma ~70% do espaço direito
- Para inserir valor customizado, user precisa procurar "Other" (está na tabela como scroll)
- **Problema:** Não é óbvio; compete com keypad pela atenção
- **Ação:** Quick-select buttons de 4 valores pré-definidos (R$30, R$60, R$100, Other) em topo claro

**Instruções: Placement Timing**
- Card Machine Instructions screen aparece ANTES de inserir o cartão
- Cash Instructions aparece APÓS selecionar Cash
- **Inconsistência:** Fluxo não é simétrico
- **Ação:** Padronizar: sempre instruções pós-seleção, OU sempre pré-ação

---

### LENTE 2: CONTRASTE & ACESSIBILIDADE

#### 🔴 CRÍTICO

**Contraste de Texto em Seletor de Idioma**
- Black #000 @ opacity 0.3 em dark blue background (#2c3e50)
- Luminância calculada: ~25 (próximo ao background ~24)
- **Ratio:** Falha crítica (~1.2:1, necessário ≥4.5:1)
- **WCAG 2.1:** Falha AA e AAA
- **Ação:** Branco @ 100% opacity OU usar cor brand accent (#50c2bc)

**Advertência "Not enough credits" — Contraste Marginal**
- Red #c8414b @ 36px (confirmado na screenshot)
- Sobre white: ~4.7:1 (marginal para WCAG AA)
- Sobre texturas/imagens: ratio cai
- **Ação:** Aumentar para 42px+ OU adicionar drop shadow/border

**Cor Teal (#50c2bc) em Branco — FALHA**
- Used para highlights, borders, active states em backgrounds claros
- Contraste: ~3.2:1 (falha para WCAG AA 4.5:1)
- **Especialmente problemático:** Labels de tabs, links, estados de seleção
- **Ação:** Este verde/teal é brand, OK para UI elements grandes, MAS para texto/linhas, aumentar saturação ou usar alternativa escura

#### 🟡 IMPORTANTE

**Imagens de Baixo Contraste**
- Ilustração de card machine (Card Machine Instructions screen) é cinza claro em background cinza mais claro
- Ícone de cartão no Exit screen (em escuro) é de difícil visualização
- **Ação:** Aumentar contraste das ilustrações; considerar outlined/stroke style

**Header Bar — Pequeno Demais**
- Logo URBS, saldo, seletor idioma, botão Exit — todos comprimidos em altura ~80px
- Botão Exit (canto superior direito) é ~32×32px
- **Problema:** A 60cm de distância, é difícil de apontar (Fitts' Law)
- **Ação:** Aumentar para 48×48px mínimo; reposicionar Exit para bottom-right (mais acessível)

**Densidade de Informação — Header**
- Simultânea: logo, saldo, idioma, hora(?), exit
- **Problema:** Muitos elementos competem; eye tracking difícil
- **Ação:** Simplificar header: apenas logo + exit; saldo move para content area

---

### LENTE 3: HIERARQUIA VISUAL

#### 🔴 CRÍTICO

**Exit / Thank You Screen — Hierarquia Invertida**
- "Thank You" em tipo GRANDE
- "Don't forget your card" em tipo PEQUENO abaixo
- **Problema:** Crítico! Esquecer o cartão é disaster (cartão preso, frustra usuário)
- **Impacto:** Usuários negligenciam aviso; cartões não retirados ficam presos
- **Ação:** "Don't forget your card" deve ser 48pt+ em vermelho/alerta; talvez piscante
- **Alternativa:** Adicionar display físico no totem com aviso sonoro

**Home Screen — Greeting vs Balance**
- "Good Morning, John!" em 32pt
- "R$ 3.00" em 64pt Bold (vermelho)
- **Problema:** Greeting é nice-to-have, balance é crítico; mas ambos competem
- **Ação:** Greeting reduzir para 24pt, cor cinza; balance permanecer 64pt (OK)

**Confirmation Screen — CTA Ambígua**
- "New Top-up" e "Print my receipt" em peso visual igual
- "New Top-up" deveria ser primary (linha de força do negócio)
- **Ação:** "New Top-up" em verde brand grande (64pt), "Print my receipt" em secondary (36pt)

#### 🟡 IMPORTANTE

**Value Selection — Sem Hierarquia Clara**
- Numeric keypad vs Ticket table vs Value display — todos grandes
- Usuário não sabe "qual ler primeiro"
- **Ação:** Layout reorganizado: 1) Valor pré-selecionado grande em topo, 2) Quick-buttons 4 maiores abaixo, 3) Keypad compact no canto

**Payment Methods Selection — Estado Selecionado Sutil**
- Cash selected = green border + green fill (16:405)
- Green (#50c2bc ou variante) não é contrastante o suficiente
- **Ação:** Aumentar border width (4px → 6px), adicionar checkmark (✓) branco sobre cartão

---

### LENTE 4: LAYOUT & ESPAÇAMENTO

#### 🔴 CRÍTICO

**Layout Assimétrico — Split Inconsistente**
- Onboarding: Dark lado ESQUERDO, white lado DIREITO
- Value Selection: White ESQUERDO, dark DIREITO
- Banknote Deposit: White ESQUERDO, dark DIREITO
- **Problema:** Usuário aprende "dark à esquerda", depois encontra dark à direita (confusão)
- **Ação:** Padronizar: SEMPRE white left / dark right (ou inverso, mas consistente)

**Navegação — Posições Variáveis**
- Back button: às vezes bottom-left, às vezes inline
- Continue button: às vezes bottom-right, às vezes label diferente
- Exit button: às vezes top-right, às vezes integrado
- **Impacto:** Usuário não forma mental model; lentidão em encontrar CTAs
- **Ação:** Definir fixed button bar (bottom, 3 slots: [Back] [Center Spacer] [Next/Continue]) OU (top-left back, top-right exit) + floating buttons

**Value Selection — Overcrowding**
- Numa única tela: valor em display grande + saldo + tabela tickets + keypad numérico
- **Problema:** Tela 1920px não é grande o suficiente; elementos lutam por espaço
- **Ação:** Dividir em 2 fluxos: 1) Quick-select R$ (buttons grandes), 2) Custom value (keypad só se clicar "Other")

#### 🟡 IMPORTANTE

**Spacing Sem Grid**
- Padding e margins variam: 16px, 20px, 24px, 32px, 48px (sem padrão)
- Não há grid visual (4px, 8px base)
- **Ação:** Definir 8px base grid; padronizar: 8, 16, 24, 32, 48, 64px

**Header Bar — Inconsistente**
- Telas 13:10, 17:790, 16:405 mostram header diferente (saldo posição varia)
- Algumas telas mostram logo, outras não
- **Ação:** Documentar "Header Bar Standard" — aparência, altura, elementos sempre presentes

**Payment Methods Cards — Proporções Variam**
- Screen 16:405 vs 231:98: cartões visualmente diferentes (aspect ratio, padding)
- **Ação:** Definir component "PaymentOption" com 320×240px fixed, reutilizável

---

### LENTE 5: TIPOGRAFIA

#### 🔴 CRÍTICO

**Pesos de Fonte Excessivos**
- Roboto: Regular, Medium, SemiBold (confunde-se), Bold, Black (+ Light em algum lugar?)
- **Problema:** Sem escala clara; é impossível saber qual peso usar para novo elemento
- **Ação:** Limitar a 3 pesos: Regular (400), Medium (500), Bold (700); eliminar Light, SemiBold, Black
- **Implementação:** Criar Text Styles em Figma: Heading (Bold 48pt), Body (Regular 18pt), Label (Medium 14pt), etc.

**Escala de Tipo Não-Sistemática**
- Tamanhos aparentes (em 4374px original): 240, 128, 96, 64, 48, 36, 32, 24, 18, 16pt
- Isso é caótico; não segue série harmônica (1.5x ou 1.618x)
- **Ação:** Definir escala: 12, 14, 16, 18, 24, 32, 42, 56, 72pt (série 1.33× ou Fibonacci)
- **Em 1920px:** scale → 12×(1920/4374) = 5.3pt mínimo (reajustar upscale)

**Line-Height Inadequado**
- Corpo de texto parece tight (~1.2x); em totem, recomenda-se 1.5-1.6x para legibilidade
- **Ação:** Definir: Headlines 1.1x, Body 1.5x, Caption 1.4x

#### 🟡 IMPORTANTE

**Inconsistência Case**
- "WELCOME" (all caps)
- "Your Balance" (title case)
- "Insert your Transport Card" (sentence case)
- **Ação:** Padronizar: Headlines em Title Case, Body em Sentence case

**Tamanho Mínimo em Totem**
- Body text em 16px é marginal para 60cm de distância
- Recomendação para totem: mínimo 18pt para body, 24pt para labels
- **Ação:** Aumentar base de 16 para 18pt

---

### LENTE 6: SISTEMA DE COR

#### 🔴 CRÍTICO

**Greens/Teals Inconsistentes**
- Usado 3+ tons de "verde": #50c2bc (teal), #28c751 (bright green), #34a853 (Google green), #73d18b (light green)
- **Problema:** Sem token system; cor selection é aleatória
- **Impacto:** Usuário não consegue associar cor a ação (o que é "botão primário"? O que é "sucesso"?)
- **WCAG:** Diferentes tons confundem colorblind users
- **Ação:** Definir 1 token Verde Sucesso (#28c751), 1 token Accent (#50c2bc para UI controls apenas)

**Color-Only Communication**
- "Not enough credits" = vermelho apenas (sem ícone)
- Selected payment method = green border apenas
- **Problema:** Viola WCAG 2.1 (Use of Color constraint)
- **Ação:** Adicionar ícones, hachuras, ou padrões visuais além de cor

**Dark Section Background Inconsistente**
- Telas usam: #2c3e50, #3c4043, #1a1a1a (nenhuma oficialmente nomeada)
- **Ação:** Definir 1 token "Dark Background Primary" e usar consistentemente

#### 🟡 IMPORTANTE

**Color Token System Não Existe**
- Todos os valores são hex hardcoded
- Se você mudar brand verde no futuro, são ~40 instances para editar manualmente
- **Ação:** Implementar no Figma: Color Variables (Figma 2023+)
  - Colors/Primary: #50c2bc
  - Colors/Success: #28c751
  - Colors/Error: #c8414b
  - Colors/Neutral/Dark: #2c3e50
  - Colors/Neutral/Light: #f5f5f5

**Teal em White Background — Contraste Marginal**
- #50c2bc em #ffffff = 3.2:1 (falha AA 4.5:1)
- Aceitável para non-text elements (borders, icons) mas não para labels
- **Ação:** Para texto: usar #2c3e50; para elementos UI grandes (buttons): OK com teal

---

### LENTE 7: CÓPIA & MICROCOPY

#### 🔴 CRÍTICO

**Erros de Digitação (Shipping Blockers)**
- "Follow the **instuctions** below" (Card Instructions) → "instructions"
- "Banknotes of 2, 5, 10, 20,50 and100 reais" → "20, 50 and 100"
- **Ação:** Audit completo de texto; usar spell-checker

**Localização Inconsistente**
- Screen 231:98 (Card Payment) exibe "Credit ou Debit Card" (mix PT/EN)
- Se tela é inglês, deve ser "Credit or Debit Card"
- **Ação:** Auditoria de todas strings em cada idioma (PT/EN/ES separadamente)

#### 🟡 IMPORTANTE

**Suposições Sobre Usuário**
- "Good Morning, John!" — Assume nome + hora do dia
- **Problemas:** Qual nome usar? E à noite? E se cartão é corporativo (sem nome)?
- **Ação:** Remover greeting personalizado, OU limitar a hora (Good Morning 05:00-12:00, Good Afternoon 12:01-17:59, etc.)

**Labels de Botão Inconsistentes**
- "Back" (genérico)
- "← Payment Method" (específico)
- "← Edit Value" (específico)
- "Continue →"
- "Confirm ✓"
- **Ação:** Padronizar: (Back, Next) OU (←, →), sem símbolos extras; labels consigo

**Copy Weakness — "Not Enough Credits"**
- "Not enough credits for 1 ticket" é informativo mas inativo
- **Melhor:** "You need R$ 3.50 more. Top up now?"
- **Ação:** Fazer microcopy "actionable" — sugerir próximo passo

**Urgência no Exit**
- "Don't forget your card" poderia ser mais urgent
- **Melhor:** "⚠️ REMOVE YOUR CARD" ou "Your card is in the slot"
- **Ação:** Aumentar tonalidade de alarme

---

### LENTE 8: CUSTO DE INTERAÇÃO

#### 🔴 CRÍTICO

**Welcome → Onboarding — Passo Redundante**
- Fluxo: 1) Screensaver desativa (touch), 2) Welcome/Onboarding mostra (language select aqui?), 3) Insert Card, 4) Card detectado → Home
- **Problema:** Passo 1 é redundante com passo 3; ZeroHeight afirma card insertion é gatilho
- **Ação:** Remover Welcome inteiramente OU usar apenas como screensaver (timeout 30s inatividade); Onboarding é ÚNICA tela pós-card insertion

#### 🟡 IMPORTANTE

**Value Selection — Descoberta de Custom Value**
- Fluxo para R$45: 1) Abrir Value Selection, 2) Procurar "Other" na tabela, 3) Clicar "Other" ou usar keypad, 4) Digitar 45
- Isso é 4+ taps vs quick-select que é 1 tap
- **Ação:** Mostrar 4 quick-select buttons (R$30, R$60, R$100, Other); keypad só aparece se "Other"

**Print Receipt — Timing Confuso**
- Após "Top-up Successful", botão "Print my receipt" está no canto inferior
- Ao mesmo tempo, card está sendo ejetado (atenção dividida)
- **Problema:** Usuário pode não ver print button enquanto retira card
- **Ação:** Separar em 2 screens: 1) Success + "Print?", 2) Card ejected (com nova oportunidade print)

**Instructions Before Action**
- Card Machine Instructions screen aparece antes de inserir card
- Usuário lê instrução, depois INSERT CARD
- OK, but timing pode ser: instrução visível 3s, auto-avanços? Ou espera input?
- **Ação:** Documentar: após 5s instruction viewed, auto-avança? Ou precisa de "I understand" button?

---

## ANÁLISE POR TELA

### **TELA 1: Screen Saver (8:224)**

**Atual:**
- Dark blue fundo, URBS logo (teal), "WELCOME / Touch the screen to start", language selector (PT/EN/ES com tiny flags), touch icon

**✅ O que funciona:**
- Visual limpo
- Logo bem posicionado
- Dark mode adequado para screensaver (low power)

**🔴 Crítico:**
- Linguagem selector contrast falha (text @30% opacity)
- Contradição com documentação ZeroHeight (não deveria haver "Press Start")
- Touch icon pequeno demais

**🟡 Importante:**
- Não claro se esta é "primeira tela" ou apenas screensaver
- Quando volta de background? Após quanto tempo inativo?

**💡 Recomendação:**
- OPÇÃO A: Remover inteiramente; Onboarding é tela inicial
- OPÇÃO B: Manter como screensaver (timeout 60s) mas remover "Touch to start" — apenas mostrar URBS logo + language selector (sem CTA)
- Implementar: Language selector 48×48px, white text, peso Bold

---

### **TELA 2: Onboarding / Insert Card (8:240)**

**Atual:**
- Split layout: left dark teal "Recharge your card here!" com bullet points, right light "Insert your Transport Card" com card illustration

**✅ O que funciona:**
- Layout claro (dark/light balance)
- Card illustration é legível
- Copy é direto

**🔴 Crítico:**
- Essa é tela PRINCIPAL pós-cold-start? Ou redundante com Welcome?
- Documentação não é clara

**🟡 Importante:**
- Bullet points no lado dark são pequenas (~18pt) — legibilidade questionável
- Dark section background cor não nomeada (qual exatamente?)
- Não há confirmação visual de "card detectado"; fluxo segue automaticamente?

**💡 Recomendação:**
- Confirmar com PO: essa é tela #1 REAL ou screensaver é?
- Se Onboarding é main: remover Welcome inteiramente
- Aumentar bullet points para 24pt
- Adicionar confirmação visual: "Waiting for card..." + spinner quando cartão detectado
- Padronizar dark background color (#2c3e50)

---

### **TELA 3: Home / Balance (13:10)**

**Atual:**
- White bg, "Good Morning, John!", Balance R$3.00 (large red), "Not enough credits for 1 ticket" (red small), last top-up info, 2 CTAs (New Top-up, Repeat Top-up)

**✅ O que funciona:**
- Balance em destaque (red, large) — correto
- Dois CTAs claros
- White background legível

**🔴 Crítico:**
- "Not enough credits" em red apenas — viola WCAG (color-only)
- Red #c8414b em white 1920px = marginal contrast (~4.7:1)

**🟡 Importante:**
- "Good Morning, John!" compete com balance — greeting deveria ser menor
- Last top-up info posição não clara
- Não há ícone/visual alarm para low balance
- Botão "Repeat Top-up" pode confundir (é atalho para último valor? Ou repete quantidade?)

**💡 Recomendação:**
- Adicionar ⚠️ ícone antes de "Not enough credits"
- Aumentar font de aviso para 20pt, adicionar background alerta
- Reduzir "Good Morning" para 24pt, cor #666
- Clarificar "Repeat Top-up": label → "Top-up (Last R$30)" para deixar claro
- Adicionar: "Last top-up: 3 hours ago" como caption pequeno (12pt)

---

### **TELA 4: Value Selection (17:790)**

**Atual:**
- Split: left white "Value: R$30.00" + balance info, right dark com tabela tickets (+1 a +10) + numeric keypad

**✅ O que funciona:**
- Layout split (white/dark) — OK
- Numeric keypad é interface familiar

**🔴 Crítico:**
- Overcrowding: value display + saldo + tabela + keypad = 4 elementos em 1 tela
- Tabela de tickets é tabla de 10 linhas — difícil discover "Other"
- Não óbvio qual ler/usar primeiro

**🟡 Importante:**
- Inconsistência de layout (vs outras telas split)
- Numeric keypad é controle adequado para totem? (tela touch é melhor que buttons?)
- Quando user clica keypad, a tabela de tickets desaparece?
- Value display tamanho varível dependendo de quanto digits?

**💡 Recomendação:**
- Redesign completo: 2 flows
  1. **Quick Select:** R$30 | R$60 | R$100 | Other (buttons grandes 240×120px)
  2. **Custom Entry:** (só se clica "Other") keypad numérico + display
- Remover tabela de tickets da tela principal (mover para lado educacional ou documentação)
- Simplificar: apenas mostrar valor em super grande (~96pt), com edit button abaixo
- Layout horizontal: [Value Display Esquerda 300px] [Quick Buttons Direita 600px]

---

### **TELA 5: Payment Methods - Selection (16:405)**

**Atual:**
- "How do you want to pay?" com 2 cards (Cash vs Credit/Debit), Cash selecionado (green border)

**✅ O que funciona:**
- Layout claro (two equal cards)
- Selection state visível (green border)
- Copy é direto

**🔴 Crítico:**
- Cards visuais não têm peso equivalente — proporciona confusão
- Green border (#50c2bc) vs green fill — qual é qual?

**🟡 Importante:**
- Onde está tela "Payment Methods - Card" (231:98)? É duplicate?
- Green color (#50c2bc) contraste marginal — pode não ser óbvio para colorblind

**💡 Recomendação:**
- Manter esta tela como única "Payment Selection"
- Aumentar selection indicator: 6px border (vs current ~2px) + checkmark (✓) branco no canto superior direito
- Se usar dark green para selected (#2c3e50 overlay), aumentar contrast
- Remover tela 231:98 (duplicate)
- Adicionar ícones: 💳 para Card, 💵 para Cash

---

### **TELA 6: Payment Methods - Card (231:98)**

**Atual:**
- Aparentemente duplicate de 16:405 mas com Card highlighted

**✅ O que funciona:**
- N/A (tela redundante)

**🔴 Crítico:**
- Redunda com 16:405; 2 telas para 1 ação é desperdício
- Fluxo não é claro: quando essa tela aparece? Após selecionar Card em 16:405?

**💡 Recomendação:**
- **DELETAR.** Consolidar em tela 16:405: estado inicial com ambos deselected, clique muda estado visual. Após seleção, automático → tela próxima (Instructions)
- Se precisar de 2 telas (transitions/anims), usar Figma "Smart Animate" entre elas no prototype

---

### **TELA 7: Cash Payment Instructions (17:10)**

**Atual:**
- White bg, "Cash Top-up / Follow the instructions below", 2 instruction cards com passos numerados + illustrations

**✅ O que funciona:**
- Layout claro
- Numeração (1, 2) é óbvia
- Ilustrações são informativas

**🔴 Crítico:**
- Texto typo: "Follow the **instuctions** below" → "instructions"

**🟡 Importante:**
- Tamanho de fonte em instruction cards é pequeno (~16pt) — OK mas marginal
- Quantidade de texto por card: ~40 caracteres
- Timing: tela fica quantos segundos? Auto-avança?

**💡 Recomendação:**
- Corrigir typo
- Aumentar tipo para 18pt em instruction text
- Adicionar botão "I understand / Continue" (não auto-avance)
- Considerar video/animation vs static illustration

---

### **TELA 8: Banknote Deposit (17:481)**

**Atual:**
- Split: left white "Deposited Amount R$21.00" + change info, right dark "Insert banknote" com instrução
- Checkbox: "Leave change as credit"

**✅ O que funciona:**
- Layout split OK
- Copy é claro

**🔴 Crítico:**
- Checkbox é inapropriado para touchscreen — target muito pequeno (~16×16px)
- Timing confuso: enquanto máquina deposita nota, essa tela visível? Por quanto tempo?
- Asymmetry: left mostra already-deposited; right mostra "insert next" — confundir fluxo

**🟡 Importante:**
- "Change available: R$4.00" — como usuário recebe change? Auto-eject? O que se esquece?
- Não claro se pode depositar MÚLTIPLAS notas nesta tela, ou é 1 nota por tela

**💡 Recomendação:**
- Remover checkbox; converter para Toggle Switch (altura 48px)
- Redefinir layout: center content
  - Top: "Total Deposited: R$21.00 | Change: R$4.00"
  - Middle: "Insert next banknote (or finish)"
  - Bottom: Toggle "Keep change as credit" com labels bilaterais
  - Bottom-right: Continue button
- Clarificar: suporta múltiplas inserções? Se sim, adicionar count ("2 of 5 notes deposited")
- Timeout: após 30s sem nova nota, auto-continua

---

### **TELA 9: Card Machine Instructions (19:401)**

**Atual:**
- Split: left white "Your Top-Up R$30.00" + balance, right dark "Insert card in machine" com card machine illustration

**✅ O que funciona:**
- Layout split OK
- Illustration é clara
- Copy é direto

**🔴 Crítico:**
- N/A

**🟡 Importante:**
- Imagem da máquina de cartão é baixo contraste (cinza claro em cinza claro)
- Não claro: qual direction inserir cartão? Card machine illustration mostra, mas é pequeno
- Timing: tela fica até quando? Até card ser lido? Até transaction complete?

**💡 Recomendação:**
- Aumentar contraste da ilustração (usar outline/stroke preto)
- Adicionar arrow animado mostrando card direction
- Aumentar texto da instruction para 20pt
- Adicionar visual: "Waiting for card..." com spinner, após 5s instrução ser exibida

---

### **TELA 10: Confirmation / Success (19:621)**

**Atual:**
- White bg, "Top-Up Successful" + large green checkmark, "Your credits are available to use!", SMS confirmation, buttons: New Top-up + Print receipt

**✅ O que funciona:**
- Checkmark é ótimo feedback visual
- Copy é celebratório
- Duas CTAs claro

**🔴 Crítico:**
- CTAs têm peso visual igual; "New Top-up" deveria ser primary (mais visível)
- Print button é secondary mas localizado em boa posição — confuso

**🟡 Importante:**
- SMS confirmation info: "sent to 11 98765-4321" — texto é pequeno (~14pt)
- Card é ejetado durante essa tela? Ou depois? Timing não claro
- Após quanto tempo essa tela desaparece (timeout)?

**💡 Recomendação:**
- Redesign CTA hierarchy:
  - "New Top-up" (verde brand, 64pt, width 300px)
  - "Print receipt?" (cinza, 32pt, width 180px)
  - Ou: mover "Print" para tela de ejeção de cartão (see next)
- Aumentar SMS confirmation text para 16pt, add small 🔔 icon
- Documentar timing: tela fica 5s? 10s? Auto-avança ou espera clique?

---

### **TELA 11: Exit / Thank You (19:1021)**

**Atual:**
- Dark blue bg, "Thank You / See you next time!", card illustration + "Don't forget your card"

**✅ O que funciona:**
- Celebratório tone
- Dark bg adequate para final screen

**🔴 CRÍTICO:**

**"Don't forget your card" deveria ser MUITO MAIS PROEMINENTE**
- Atual: pequeno, embaixo
- Problema: cartão PRESO na máquina, usuário sai sem retirar, card perdido
- Impacto: frustração do usuário, risco operacional (card abandonment)
- **Isso é #1 usability risk da interface inteira**

**🟡 Importante:**
- Card illustration é baixo contraste (cinza em azul escuro)
- "Thank You" deveria ser MENOR, não MAIOR
- Sem botão "I retrieved my card" para confirmar

**💡 Recomendação (CRITICAL):**
- **Redesign Complete:**
  - Remover/reduzir "Thank You" (secundário)
  - AUMENTAR "Don't forget your card / REMOVE YOUR CARD" para 56pt, VERMELHO (#c8414b), Bold, piscante (3s on/off)
  - Adicionar ⚠️ ícone grande (96×96px)
  - Adicionar: "Your card is in the slot above" (instrução)
  - Botão bottom: "I have my card" (confirma ejeção, auto-returna home após 5s se não clicado)
  - CONSIDER: adicionar alarme sonoro (beep) enquanto card não retirado

---

## ACHADOS CONSOLIDADOS

### PROBLEMA #1: Fluxo Inicial Contraditório (Welcome vs Onboarding)

**Simples de fix, crítico de impacto:**
- Welcome screen "Touch to start" vs Onboarding "Insert card" — uma é redundante
- ZeroHeight doc diz card insertion é gatilho único
- **Decisão:** 
  - OPÇÃO A: Welcome é screensaver (timeout 60s, sem CTA) + Onboarding é tela #1
  - OPÇÃO B: Remover Welcome inteiramente, Onboarding é única tela inicial

---

### PROBLEMA #2: Falta de Design System (Blocker para Escalabilidade)

**Sistema está completamente manual:**
- 0 color tokens (todas hex hardcoded)
- 0 text styles (todas manual)
- 0 components reutilizáveis (tudo é Groups)
- 0 spacing system (padding/margin aleatório)
- Layer naming caótico ("Group", "Frame", "Rectangle 42")

**Consequência:** Qualquer mudança de brand color = 40+ edições manuais; manutenção futura é pesadelo

**Rebuild required:**
1. Define 12 color tokens (primary, success, error, neutrals)
2. Define 8 text styles (H1-H3, Body, Caption, Label, CTA)
3. Create 6 reusable components (Button, Card, Toggle, ToggleGroup, TextField, InstructionCard)
4. Create 8px base grid system
5. Document spacing rules (use 8px multiples)

---

### PROBLEMA #3: Acessibilidade — Violações Críticas WCAG

| Violação | Tela(s) | Severidade | Fix |
|----------|---------|-----------|-----|
| Contraste Language Selector (1.2:1) | 8:224 | Blocker | White text @ 100% |
| Avisos só em cor | 13:10, 17:481 | Blocker | Adicionar ícones/padrões |
| Checkbox pequeno (<44px) | 17:481 | Blocker | Converter Toggle 48×48px |
| Botão Exit pequeno (<48px) | Multiple | Blocker | Aumentar para 48×48px |
| Teal em white marginal (3.2:1) | Multiple | AA Fail | Usar texto escuro ou aumentar saturação |

---

### PROBLEMA #4: Hierarquia Invertida em Telas Críticas

| Tela | Issue | Fix |
|------|-------|-----|
| Exit/Thank You | "Thank You" grande, "Don't forget card" pequeno | INVERTER: card warning 56pt, piscante, vermelho |
| Home/Balance | Greeting vs Balance compete | Greeting 24pt cinza, Balance 64pt red |
| Confirmation | New Top-up vs Print igual | New Top-up primary (64pt), Print secondary (32pt) |

---

### PROBLEMA #5: Overcrowding em Value Selection

Tela 17:790 cram: valor + saldo + tabela 10-linhas + keypad = mental overload

**Fix:** Split em 2 flows:
1. Quick Select (4 buttons grandes: R$30, R$60, R$100, Other)
2. Custom Input (só keypad, se Other selecionado)

---

### PROBLEMA #6: Duplicação & Inconsistência

| Screens | Issue | Fix |
|---------|-------|-----|
| 8:224 + 8:240 | Welcome vs Onboarding overlap | Consolidate: decide qual é tela #1 |
| 16:405 + 231:98 | Payment selection duplicada | Manter 1, deletar outro |
| Split layout | Dark esquerda vs direita inconsistente | Padronizar: SEMPRE white left / dark right |
| Navigation buttons | Posições variam | Definir fixed bottom bar (Back, space, Next) |

---

### PROBLEMA #7: Microcopy Issues

- Typos: "instuctions", "20,50", "and100"
- Localization mix: "ou" (PT) em tela English
- Suposições fracas: "Good Morning, John!" (e à noite? E sem nome?)
- Weakness: "Not enough credits" (não actionable)

---

## RECOMENDAÇÕES PRIORIZADAS

### 🔴 CRÍTICO — Fix antes de Shipping

1. **Remove/Consolidate Welcome+Onboarding Contradiction**
   - Decisão clara com PO sobre qual é tela inicial
   - Implement em Figma: 1 fluxo limpo
   - Timing: 1 sprint

2. **Fix WCAG Violations**
   - Language selector: white text, 48×48px, 100% opacity
   - Low balance warning: adicionar ícone + color (não só red)
   - Checkbox → Toggle 48×48px
   - Exit/Top-right button → 48×48px
   - Timing: 1 sprint

3. **Redesign Exit/Thank You Screen**
   - "Don't forget card" DEVE ser 56pt, vermelho, piscante
   - Adicionar ⚠️ ícone + botão confirmação
   - Critical for cart abandonment prevention
   - Timing: 1 sprint

4. **Create Basic Design System**
   - 12 color tokens (Figma Variables)
   - 8 text styles (Figma)
   - 6 core components (Button, Card, Toggle, etc.)
   - Timing: 2 sprints

---

### 🟡 IMPORTANTE — Next Iteration

5. **Redesign Value Selection Flow**
   - Quick-select + custom keypad (não simultaneamente)
   - Remove ticket table (move to separate docs)
   - Timing: 1 sprint

6. **Standardize Layout Patterns**
   - Define standard header bar (appear on all screens)
   - Define fixed button bar placement
   - Consolidate split-layout (white left / dark right always)
   - Timing: 1 sprint

7. **Typography System**
   - Limit to 3 font weights (Regular, Medium, Bold)
   - Define harmonic scale (12, 14, 16, 18, 24, 32, 42, 56, 72pt)
   - Implement in Figma text styles
   - Timing: 1 sprint

8. **Consolidate Duplicate Screens**
   - Merge Payment Methods telas (16:405 + 231:98 → 1)
   - Timing: 2 days

---

### 🟢 QUICK WINS

9. **Copy Audit & Fixes**
   - Spell-check all text (fix typos)
   - Localization audit (PT/EN/ES separate)
   - Microcopy improvements (make actionable)
   - Timing: 3 days

10. **Contrast Fixes**
    - Increase warning text from 36px → 42px
    - Verify red #c8414b contrast on all backgrounds
    - Timing: 2 days

11. **Layer Naming Cleanup**
    - Semantic names (not "Group 42")
    - Consistent naming scheme
    - Timing: 2 days

---

### 💡 STRATEGIC (Future Phases)

12. **Implement Design Tokens Complete**
    - Spacing tokens (8px base)
    - Border radius tokens
    - Shadow tokens
    - Animation/timing tokens

13. **Component Library**
    - Build Figma component set
    - Document variants (disabled, loading, error states)
    - Publish as design system library

14. **Animation/Micro-interactions**
    - Loading spinners
    - Transition between screens
    - Button feedback (ripple, press states)
    - Card ejection animation

15. **Accessibility Enhancements (Beyond WCAG)**
    - Add focus indicators (keyboard navigation)
    - Implement ARIA labels (if converted to digital)
    - Sounds for alerts (low-vision users)
    - Haptic feedback (card ejection, confirmation)

---

## TABELA DE REFERÊNCIA RÁPIDA — O QUE ESTÁ BOM

| Elemento | Tela(s) | Nota |
|----------|---------|------|
| Layout split (white/dark concept) | 8:240, 17:10, 19:401 | Limpo, funciona bem |
| Large balance display | 13:10 | Correta hierarchy |
| Checkmark em success | 19:621 | Ótimo feedback visual |
| Numeric keypad | 17:790 | Interface familiar |
| Two CTA patterns | 16:405, 19:621 | Estrutura lógica |
| Dark screensaver | 8:224 | Bom para power savings |
| Card illustrations | Multiple | Visualmente claras |
| Copy direto (sem jargão) | Most screens | Acessível para usuário comum |

---

## PRÓXIMOS PASSOS

### Sprint 1: Critical Fixes (2-3 semanas)
- [ ] Consolidate Welcome+Onboarding (decisão arquitetura)
- [ ] WCAG fixes (contrast, size)
- [ ] Redesign Exit screen (card warning)
- [ ] Setup basic design system (colors, text styles)

### Sprint 2: Standardization (2 semanas)
- [ ] Redesign Value Selection
- [ ] Standardize layout patterns (header, buttons)
- [ ] Consolidate duplicate screens
- [ ] Typography system

### Sprint 3: Polish & QA (1 semana)
- [ ] Copy audit + fixes
- [ ] Accessibility QA (manual WCAG check)
- [ ] Layer naming + file cleanup
- [ ] Prototype testing (usability)

### Future: Design System Maturity
- [ ] Full component library (Figma)
- [ ] Animation specs
- [ ] Handoff documentation for dev
- [ ] Accessibility audit (3rd party)

---

## CONCLUSÃO

**O design de 2019 é funcional mas precisa de modernização crítica para:**
1. Resolver contradições arquiteturais (Welcome/Onboarding)
2. Eliminar violações de acessibilidade (contraste, tamanho, cor-only)
3. Implementar base de design system (escalabilidade futura)
4. Melhorar hierarquia em telas críticas (card ejection warning)
5. Simplificar fluxos complexos (Value Selection overcrowding)

**Estimativa total de redesign:** 6-8 semanas (assumindo 1 designer, 1 PO disponível, sem dependency em dev)

**Recomendação:** Priorizar críticos (Sprint 1) antes de qualquer handoff para desenvolvimento. Design system é investimento inicial que economiza 20+ horas em manutenção futura.

---

*Relatório preparado: 15 de abril de 2026*  
*Analisador: Design Review — 11 telas, 8 lentes críticas*  
*Status: Pronto para Discussão PO + Design Lead*
