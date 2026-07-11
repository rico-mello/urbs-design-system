# Product

## Register

Técnico, direto, evidence-first — o tom de uma documentação de design
system em uso, não de peça de marketing. Prosa curta, claims ancorados
em código ou número verificável.

## Users

Designers, engenheiros e recrutadores avaliando o portfolio do Rico
Mello. Leem em desktop (24"+), com mouse, em sessões de 3-15 minutos.
Categorias:

- **Recrutadores / hiring managers** — querem ver craft, decisão e
  rigor em pouco tempo. Escaneiam landing, abrem 1-2 foundations, leem
  README do repo.
- **Designers e engenheiros peer** — leem
  [`METHODOLOGY.md`](METHODOLOGY.md), [`ACCESSIBILITY.md`](ACCESSIBILITY.md)
  e a pasta [`process/`](process/) pra entender o "porquê" das
  decisões.
- **Clientes / parceiros futuros** — buscam evidência de que Rico
  entrega produto, não só comp. Conferem fidelidade 1:1 entre docs e a
  app real em
  [urbs-card-recharge-totem.vercel.app](https://urbs-card-recharge-totem.vercel.app).

Mobile é suportado mas não é o caso de uso primário — o conteúdo é
denso e técnico.

## Product Purpose

Tornar visível o raciocínio de design e engenharia por trás de um
produto real (o totem URBS). Cada componente da docs site corresponde a
um componente que o kiosk realmente shipa — mesmas dimensões, mesmos
tokens, mesmos estados de interação. Quando docs e app divergem, a app
vence e a doc se ajusta.

Sucesso = um designer sai do site sabendo *como* o sistema foi
construído (não só *o que* tem); um engenheiro sai sabendo onde clicar
pra ver código real; um recrutador sai com evidência de craft sério,
não mais um portfolio genérico.

## Brand Personality

Confiável · Civil · Eficiente.

Tom herdado do totem (mesmo design system, mesma paleta URBS) — mas
expresso aqui em registro brand: a página em si É o produto. Hero forte
em vez de hero útil, foundations apresentadas como peças de evidência,
process/ exposto como camada de portfolio.

Não é tech-startup, não é editorial-magazine, não é Notion-clone. É
"infra civic que documenta a si mesma com a mesma seriedade com que
foi construída".

## Anti-references

A docs site não deve parecer:

- **Site de prefeitura genérico.** Layout em tabela, fontes do
  sistema, paleta governamental sem critério. Antítese do que estamos
  fazendo.
- **SaaS template (Linear-clone, Stripe-clone).** Hero com gradient
  roxo, bullets de features, "trusted by", logos cinza-claro. Não é
  produto à venda — é case study técnico.
- **Dashboard Vercel/Notion genérico.** Sidebar + grid de cards +
  skeleton loaders cinza-claro tinted. A sidebar de navegação aqui é
  de necessidade documental, não de chrome SaaS.
- **Portfolio AI-gerado genérico.** Inter font, gradient mesh,
  glassmorphism, cards aninhados, copy do tipo "crafted with care".
  Tudo que grita LLM-default — exatamente o que o
  [`METHODOLOGY.md`](METHODOLOGY.md) deve refutar com evidência.

## Design Principles

1. **Practice what you preach.** A docs site usa o próprio sistema que
   documenta. Se um princípio diz "cards aninhados são bug", a docs
   não pode ter cards aninhados em si mesma. Token violation no chrome
   da doc é falha de credibilidade.

2. **Source-of-truth hierarchy.** Os `.tsx` em `urbs-totem/` são
   canônicos. A docs site e o Figma espelham. Quando há divergência,
   a app vence — `sync-tokens.ps1` força essa direção, não o
   contrário.

3. **Show, don't tell.** Cada claim tem worked example, live preview
   ou link pro código. "Three-layer tokens" não é parágrafo de teoria
   — é `tokens.css` mostrado em camadas, com diff visível.

4. **Method é o produto, não o output.** A pasta
   [`process/`](process/) (audits, lessons learned, debug reports,
   session briefs) é o que diferencia esse repo de "outro design
   system bonito". O processo está exposto porque ele É a peça de
   portfolio.

5. **Kiosk-truth nas previews.** Os preview stages renderizam
   componentes nas surfaces reais do kiosk (`#FFFFFF` / `#1C2A3A`),
   não no chrome da doc. Mantemos o contrato 1:1 com produção mesmo
   quando isso força exceção WCAG documentada.

## Accessibility & Inclusion

- **WCAG 2.1 AA** é o piso, auditado em
  [`ACCESSIBILITY.md`](ACCESSIBILITY.md).
- **Exceções kiosk-truth** documentadas com rationale e contrast
  ratios. Exceções são reasoned out loud, não silenciadas.
- **`text-secondary` e `text-muted`** apontam para tokens distintos no
  chrome da doc (slate-600 / slate-550, AA-compliant) vs. dentro de
  preview stages (slate-500 / slate-400, kiosk-truth). Token override
  via `[data-preview-stage]`.
- **View transitions** via `<ClientRouter />` respeitam
  `prefers-reduced-motion`.
- **Mobile** suportado tecnicamente; conteúdo denso é melhor lido em
  desktop, mas nada quebra abaixo de 768px.
