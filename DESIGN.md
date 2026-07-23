---
version: alpha
name: DoubleN-global-design-system
base: Uber (https://getdesign.md/uber/design-md)
adopted: 2026-09-03
language: en-only # 사이트 전체 콘텐츠는 영어만. 한국어/베트남어 사용 금지
description: >
  Uber의 흑백 듀엣 + 단일 pill 시그니처 + 에디토리얼 4:3 이미지 체계를 기반으로,
  Double N Corporation의 글로벌 프랜차이즈 본사 사이트를 위해 각색한 디자인
  시스템. Uber를 베이스로 고른 이유는 스타일이 아니라 전환 메커니즘이 동일하기
  때문이다 — ① 다중 이해관계자(소비자·가맹주·해외 마스터 파트너)를 한 사이트에서
  상대하는 오퍼레이션 기업 구조가 같고 ② Uber 히어로의 ride-request 폼 카드가
  double-n의 파트너십 문의 카드와 같은 역할을 하며 ③ 무채색 베이스가 음식 사진(곱창·
  숯불·구운 고기) 사진에 색을 전부 양보하게 만든다. F&B 온도를 위해 원본에 없는
  ember 액센트 1개를 추가했다(아래 "원본에서 벗어난 지점" 참고).
colors:
  primary: "#000000"
  on-primary: "#ffffff"
  ink: "#000000"
  body: "#5e5e5e"
  mute: "#6b6b6b" # 밝은 배경 셋 전부에서 WCAG AA를 넘기는 가장 밝은 회색
  hairline-mid: "#4b4b4b"
  canvas: "#ffffff"
  canvas-soft: "#efefef"
  canvas-softer: "#f3f3f3"
  surface-pressed: "#e2e2e2"
  link: "#0000ee"
  on-dark: "#ffffff"
  black-elevated: "#282828"

  # ── 원본(Uber)에 없는 double-n 추가 토큰 ──
  # Uber는 "제3의 색 없음"이 원칙이지만, F&B는 무채색만으로는 식욕이 죽는다.
  # 숯불의 잉걸불에서 딴 단 하나의 웜 액센트로, CTA가 아니라 강조·수치·
  # 진출 현황 배지에만 쓴다. 이걸 CTA에 쓰면 원본의 흑백 CTA 위계가 깨진다.
  ember: "#d6431b" # 잉걸불 — 강조 수치(0% closure 등), 활성 상태. 검정 밴드·대형 텍스트·도형용
  ember-deep: "#c43b16" # 밝은 표면 위 작은 텍스트용 ember (폼 에러·번호 마커·배지)
  ember-soft: "#fdeee9" # ember 배경 틴트 (배지·하이라이트 행)
  on-ember: "#ffffff"

typography:
  display-xxl:
    fontFamily: UberMove, UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 52px
    fontWeight: 700
    lineHeight: 64px
  display-xl:
    fontFamily: UberMove, UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
  display-lg:
    fontFamily: UberMove, UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
  display-md:
    fontFamily: UberMove, UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
  display-sm:
    fontFamily: UberMove, UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
  body-lg:
    fontFamily: UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 18px
    fontWeight: 500
    lineHeight: 24px
  body-md:
    fontFamily: UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-md-strong:
    fontFamily: UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 16px
    fontWeight: 500
    lineHeight: 20px
  body-sm:
    fontFamily: UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  body-sm-strong:
    fontFamily: UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 16px
  caption:
    fontFamily: UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 12px
    fontWeight: 400
    lineHeight: 20px
  button-large:
    fontFamily: UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 18px
    fontWeight: 500
    lineHeight: 24px
  button-md:
    fontFamily: UberMoveText, system-ui, Helvetica Neue, Arial, sans-serif
    fontSize: 16px
    fontWeight: 500
    lineHeight: 20px

rounded:
  none: 0px
  md: 8px
  lg: 12px
  xl: 16px
  pill: 999px
  pill-tab: 36px
  full: 9999px

spacing:
  xxs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px

components:
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md-strong}"
    padding: "{spacing.lg} {spacing.3xl}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.body-md-strong}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md} {spacing.2xl}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    borderColor: "{colors.surface-pressed}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md} {spacing.2xl}"
  button-on-dark:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md} {spacing.2xl}"
  nav-drawer:
    backgroundColor: "{colors.canvas}"
    borderColor: "{colors.surface-pressed}"
    width: 288px
    padding: "{spacing.lg} {spacing.xl}"
  nav-scrim:
    backgroundColor: rgba(0, 0, 0, 0.6)
  button-icon-toggle:
    backgroundColor: "{colors.canvas}"
    borderColor: "{colors.surface-pressed}"
    textColor: "{colors.ink}"
    iconSize: 20px
    rounded: "{rounded.pill}"
    padding: "{spacing.md}"
  button-subtle:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md} {spacing.lg}"
  button-floating:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md}"
  button-large-rounded:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-large}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg} {spacing.xl}"
  button-tab-translucent:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md-strong}"
    rounded: "{rounded.pill-tab}"
  text-input:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  text-input-on-soft:
    backgroundColor: "{colors.canvas-softer}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  card-content:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  card-elevated:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  card-soft-tinted:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  promo-card-illustrated:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display-md}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  promo-card-on-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    typography: "{typography.display-md}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  request-form-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"
  request-form-input-row:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  category-button:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm-strong}"
    rounded: "{rounded.pill}"
    padding: "{spacing.sm} {spacing.lg}"
  faq-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md-strong}"
    padding: "{spacing.lg} 0"
  app-download-pill:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md-strong}"
    rounded: "{rounded.pill}"
    padding: "{spacing.md} {spacing.xl}"
  hero-band-light:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display-xxl}"
    padding: "{spacing.3xl} {spacing.3xl}"
  hero-band-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    typography: "{typography.display-xxl}"
    padding: "{spacing.3xl} {spacing.3xl}"
  showcase-image-card:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    typography: "{typography.display-xxl}"
    rounded: "{rounded.xl}"
    padding: "{spacing.3xl}"
  link-blue:
    textColor: "{colors.link}"
    typography: "{typography.body-md}"
  link-editorial:
    textColor: "{colors.ink}"
    typography: "{typography.body-md-strong}"
    textDecoration: underline
  link-on-dark:
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
  link-mute:
    textColor: "{colors.hairline-mid}"
    typography: "{typography.body-md}"
  link-mute-soft:
    textColor: "{colors.mute}"
    typography: "{typography.body-md}"
  icon-button-circular:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  footer:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-sm}"
    padding: "{spacing.3xl} {spacing.3xl}"

  # ─── Examples (illustrative) — auto-derived; resolve any TO_FILL markers below ───
  ex-pricing-tier:
    description: "Default tier card. Mirrors card-content chrome with canvas-soft surface and a faint border."
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    borderColor: "{colors.surface-pressed}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  ex-pricing-tier-featured:
    description: "Featured tier — polarity-flipped to ink with white text."
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  ex-product-selector:
    description: "Plan picker — re-purposed for the brand's Ride / Eats / Reserve tier picker. Uses category-button pills inside the frame."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.none}"
    padding: "{spacing.2xl}"
  ex-cart-drawer:
    description: "Subscription summary — line items per add-on (NOT a literal e-commerce cart)."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
    item-divider: "{colors.surface-pressed}"
  ex-app-shell-row:
    description: "Sidebar nav row. Active state uses brand primary as a left-edge indicator bar."
    backgroundColor: "{colors.canvas}"
    activeIndicator: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.md} {spacing.lg}"
  ex-data-table-cell:
    description: "Default data-table th + td chrome. Header uses body-sm-strong 500 weight; body uses body-sm."
    headerBackground: "{colors.canvas-soft}"
    headerTypography: "{typography.body-sm-strong}"
    bodyTypography: "{typography.body-sm}"
    cellPadding: "{spacing.md} {spacing.lg}"
    rowBorder: "{colors.surface-pressed}"
  ex-auth-form-card:
    description: "Sign-in / sign-up card. Mirrors card-content chrome with text-input primitives inside."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  ex-modal-card:
    description: "Modal dialog surface — same chrome as card-content with Level 2 drop shadow."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.xl}"
    padding: "{spacing.2xl}"
  ex-empty-state-card:
    description: "Empty-state illustration frame. Generous padding on canvas-soft surface."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.xl}"
    padding: "{spacing.3xl}"
    captionTypography: "{typography.body-md}"
  ex-toast:
    description: "Toast notification surface — flat-cornered card-content chrome with Level 2 drop shadow."
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.xl}"
    padding: "{spacing.md} {spacing.lg}"
    typography: "{typography.body-sm}"
---

## Overview

Uber is a transportation-and-delivery super-app — ride, eats, freight, the whole urban logistics layer — and the brand's web surface signals that scale through restraint: no third colour, no accent palette, no illustration that fights the headline. The page is structurally a black-and-white duet, where black `{colors.primary}` is the conversion anchor (every CTA pill, every nav login button, the footer fill) and `{colors.canvas}` white carries everything else. The only consistent decoration is a body of editorial 4:3 illustrations — riders, drivers, parking lots, cars-on-highway — that ground the marketing without leaking accent colour into the system.

Type is the second decisive voice. Two custom faces carry every page: `UberMove` at weight 700 for headlines (32 – 52 px display sizes with tight 1.22 – 1.25 line-height, never letter-spaced), and `UberMoveText` at weights 400 / 500 for body, button, and link. The pairing reads as engineering-grade — no italic, no decorative weight, no tracking flourish. Headlines are sentence-case; eyebrows are uppercase only when used as the section eyebrow ("WHY BECOME"); buttons are sentence-case.

The single shape signature is the pill. Every interactive element rounds to `{rounded.pill}` 999 px — primary CTA, secondary CTA, subtle gray pill, white floating pill, category chip, app-download badge. Cards and surfaces round to `{rounded.xl}` 16 px; the larger "Go Get 2026" annual-showcase card uses the same 16 px shape, just at scale. The tab-toggle on the hero ride-request form uses an off-shape `{rounded.pill-tab}` 36 px — barely-pill, deliberately tighter than the canonical 999 px pill.

**Key Characteristics:**

- A two-colour CTA hierarchy: black `{colors.primary}` pill for primary conversion targets; white `{colors.canvas}` pill (sometimes with a soft drop shadow) for secondary; subtle gray `{colors.canvas-soft}` pill for tertiary or chip variants.
- The pill is the single signature shape — `{rounded.pill}` 999 px on every interactive element except the tab-toggle (`{rounded.pill-tab}` 36 px) and the larger product cards (`{rounded.xl}` 16 px).
- Every headline is sentence-case in `{typography.display-xl}` / `{typography.display-xxl}` weight 700; no all-caps display.
- Editorial 4:3 illustrations of riders / drivers / cars are the only consistent decorative system; no gradients, no atmospheric backdrops, no shadows that aren't card-elevation hints.
- A signature alternating-band rhythm: white feature card → black promo card (with white text and white CTA) → white feature card → black footer. The black bands are NOT hero-only; they appear mid-page as promo callouts.
- A signature ride-request form card on the hero: pickup pin input + destination input + date/time chip + black "See prices" pill, all stacked inside a `{rounded.xl}` shadowed card.

## Colors

### Brand & Accent

- **Ink Black** (`{colors.primary}` — `#000000`): The brand's only conversion colour. Every primary CTA pill, the footer fill, every dark promo band, every nav login button. The system has no secondary accent.
- **Surface Pressed** (`{colors.surface-pressed}` — `#e2e2e2`): The pressed-state fill for white pills — a soft grey that's used only in active / pressed states.
- **Black Elevated** (`{colors.black-elevated}` — `#282828`): A near-black used on hover for the translucent white tab-toggle pill. Documented as a system colour because it appears on a recurring brand control.

### Surface

- **Canvas** (`{colors.canvas}` — `#ffffff`): The default page background.
- **Canvas Soft** (`{colors.canvas-soft}` — `#efefef`): The soft gray fill for category chips, form-input rows inside the ride-request card, and subtle pill buttons.
- **Canvas Softer** (`{colors.canvas-softer}` — `#f3f3f3`): A slightly lighter gray used as a nested-input fill on white surfaces.

### Text

- **Ink** (`{colors.ink}` — `#000000`): Every heading and body paragraph on light surfaces.
- **Body** (`{colors.body}` — `#5e5e5e`): Secondary text — captions, sub-headings, supporting copy.
- **Hairline Mid** (`{colors.hairline-mid}` — `#4b4b4b`): A mid-gray used for muted link text inside footer columns and breadcrumb-style nav.
- **Mute** (`{colors.mute}` — `#6b6b6b`): The lightest text role — placeholder text, fine print, low-priority metadata. It is the lightest gray that still clears WCAG AA (4.5:1) on all three light canvases, so "lightest" never means "unreadable".
- **On Dark** (`{colors.on-dark}` — `#ffffff`): All text on `{colors.ink}` surfaces (footer, dark promo bands).

### Accent (ember)

`ember` is the one warm accent this system allows, and it is the only token that
ships in **two surface variants**. A single hex cannot carry it: at 12-14 px,
`#d6431b` clears AA on black (4.68:1) but not on white (4.49:1) or on its own
`ember-soft` tint (3.97:1), and darkening it far enough to fix the light side
drops it below AA on the black band. Same split, same reason as
`link` / `link-on-dark`.

- **Ember** (`{colors.ember}` — `#d6431b`): dark bands and large/graphic marks —
  the StatBand figures (36-52 px, AA Large), map arcs and nodes, the active-nav
  bar, timeline dots.
- **Ember Deep** (`{colors.ember-deep}` — `#c43b16`): the accent as **small text
  on light surfaces** — form error messages, numbered list markers, the
  "Now expanding" badge on `ember-soft`. Clears 4.5:1 on all four light
  surfaces (white, `canvas-soft`, `canvas-softer`, `ember-soft`).

Picking by surface is not a judgment call: `src/app/contrast.test.ts` fails the
build when a declared pair drops below its threshold.

### Semantic

The brand does not maintain a separate error / success / warning palette in its public marketing surface. Validation cues come from the primary black or from the brand's editorial illustrations. The `#0000ee` link colour is the system's only chromatic — it's the browser-default link blue, appearing in body-copy inline links inside legal / footer text.

## Typography

### Font Family

Two custom faces carry the entire system:

1. **A custom geometric display sans** (extracted as `UberMove`) for every headline. Weight 700 only; no italic; no tracking variation. Sizes range from `display-sm` 20 px up to `display-xxl` 52 px on the hero. Line-heights tighten to 1.22 – 1.25 at display sizes for a poured-on-the-page look.
2. **A custom text sans** (extracted as `UberMoveText`) for body, button, link, and small headings. Weights 400 and 500 are the working pair. Used at 12 – 18 px; 24 px maximum for ride-request form labels. Tracking is always neutral.

The two faces share a family DNA but never overlap roles — the display face never carries a body paragraph; the text face never carries a hero headline.

### Hierarchy

| Token                         | Size | Weight | Line Height | Use                                                              |
| ----------------------------- | ---- | ------ | ----------- | ---------------------------------------------------------------- |
| `{typography.display-xxl}`    | 52px | 700    | 64px        | Hero headline ("Go anywhere with Uber", "Drive when you want").  |
| `{typography.display-xl}`     | 36px | 700    | 44px        | Page section headlines ("Plan for later", "Safety, simplified"). |
| `{typography.display-lg}`     | 32px | 700    | 40px        | Promo-card headlines.                                            |
| `{typography.display-md}`     | 24px | 700    | 32px        | Card titles, illustrated-promo headlines.                        |
| `{typography.display-sm}`     | 20px | 700    | 28px        | Sub-card headings.                                               |
| `{typography.body-lg}`        | 18px | 500    | 24px        | Lead paragraphs and larger body.                                 |
| `{typography.body-md}`        | 16px | 400    | 24px        | Default paragraph body.                                          |
| `{typography.body-md-strong}` | 16px | 500    | 20px        | Bolded inline body and most button labels.                       |
| `{typography.body-sm}`        | 14px | 400    | 20px        | Captions, secondary metadata.                                    |
| `{typography.body-sm-strong}` | 14px | 500    | 16px        | Bold caption / chip labels.                                      |
| `{typography.caption}`        | 12px | 400    | 20px        | Fine print, footer secondary lines.                              |
| `{typography.button-large}`   | 18px | 500    | 24px        | Large rounded buttons inside the ride-request form.              |
| `{typography.button-md}`      | 16px | 500    | 20px        | Default button label.                                            |

### Principles

- **Sentence-case is the voice.** No all-caps headlines. Eyebrow tags ("WHY BECOME") are the rare exception.
- **Weight 700 is for headlines; weight 500 is for buttons and emphasis.** Don't promote button labels to 700.
- **No tracking flourish.** The display face is never letter-spaced, positive or negative.
- **Two faces, two roles.** UberMove for display; UberMoveText for everything else. Never cross the streams.

### Note on Font Substitutes

The two faces are proprietary. Open-source substitutes:

- **Display sans** — _Inter_ weight 700 with `font-feature-settings: "ss01"` enabled comes closest. _Geist_ weight 700 is the second-best option.
- **Text sans** — _Inter_ weights 400 / 500 match the geometric width and x-height. _Plus Jakarta Sans_ is a softer alternative if the brand wants a less neutral feel.

## Layout

### Spacing System

- **Base unit**: 4 px. Most captured values are multiples of 4 with a few 6-px sub-multiples (10, 14) inside button padding.
- **Tokens**: `{spacing.xxs}` 4 px · `{spacing.xs}` 6 px · `{spacing.sm}` 8 px · `{spacing.md}` 12 px · `{spacing.lg}` 16 px · `{spacing.xl}` 20 px · `{spacing.2xl}` 24 px · `{spacing.3xl}` 32 px.
- **Section padding**: marketing bands sit at `{spacing.3xl}` 32 px top/bottom on tighter pages and `{spacing.3xl} {spacing.3xl}` for hero bands; promo cards inset at `{spacing.2xl}` 24 px.
- **Card interior padding**: content cards sit at `{spacing.2xl}` 24 px; the ride-request form uses `{spacing.lg}` 16 px to keep the form compact.
- **Inline gap**: button rows, category chip rows, app-store pill rows use `{spacing.md}` 12 px between siblings.

### Grid & Container

- **Max width**: ~1200 px container; centred with horizontal gutters of `{spacing.3xl}` 32 px on desktop, `{spacing.lg}` 16 px on mobile.
- **Column patterns**:
  - Promo-card rows: 2-up at desktop (image left + content right, alternating sides), 1-up at mobile.
  - Category chips: horizontal flex with wrap.
  - FAQ rows: full-width single-column.
  - App-download pills: 2-up at desktop (Rider + Driver), 1-up at mobile.

### Whitespace Philosophy

Card-to-card spacing carries the rhythm — between two stacked promo cards there's roughly a full `{spacing.3xl}` 32 px gutter; inside a card the headline / paragraph / CTA stack is tight (`{spacing.sm}` 8 px between siblings). The black promo bands and the footer have no internal hairlines — content sits on flat ink with white text.

### Responsive Strategy

#### Breakpoints

| Name          | Width       | Key Changes                                                                          |
| ------------- | ----------- | ------------------------------------------------------------------------------------ |
| Mobile        | < 600px     | Nav collapses to hamburger; promo cards stack; ride-request form becomes full-width. |
| Mobile-Large  | 600–767px   | Same as Mobile; chip rows enable horizontal scroll.                                  |
| Tablet        | 768–1119px  | 2-up promo grid at upper widths; nav stays horizontal until ≥ 1120 px.               |
| Desktop       | 1120–1135px | Full nav row visible; promo cards 2-up.                                              |
| Desktop-Large | ≥ 1136px    | Container caps at ~1200 px; bands stay edge-to-edge while content centres.           |

#### Touch Targets

The pill `button-primary` renders at ~44 px tall (10 px vertical padding + 24 px label line-height); the larger `button-large-rounded` at ~56 px. Both meet WCAG AAA at all breakpoints. Category chips inflate to ≥ 44 px tall through extra padding on touch viewports.

#### Collapsing Strategy

- **Nav**: full link row + Help / Log in / Sign up pills at desktop. Collapses to logo + hamburger at mobile; menu overlays full-screen with the same link list stacked. — **이 프로젝트는 full-screen 대신 오른쪽 드로어를 쓴다** ("원본에서 벗어난 지점" 참고). 위 줄은 원본 기술이므로 그대로 둔다.
- **Ride-request form card**: at desktop, the form sits inside a max-490-px `{rounded.xl}` card with shadow. At mobile, full-width with edge-to-edge.
- **Promo cards**: at desktop, image-left + content-right (or alternating). At mobile, image always above content.
- **Annual showcase card**: scales from a 2:3 desktop frame to a 4:3 mobile frame; date text resizes proportionally.

#### Image Behavior

- **Editorial illustrations**: 4:3 or 16:9 hard-edge rectangles; never cropped to a circle, never tilted. Aspect preserved.
- **Photography**: same — square or landscape; framed inside `{rounded.xl}` card chrome.
- **Maps in ride-request flow**: full-bleed inside a card; rounded corners follow the parent card.
- **Logo bar**: SVG vector, monochrome, consistent height.

## Elevation & Depth

| Level                 | Treatment                              | Use                                                                              |
| --------------------- | -------------------------------------- | -------------------------------------------------------------------------------- |
| Level 0 — Flat        | No shadow, no border.                  | Default — most cards and surfaces lean on hairline-of-canvas contrast.           |
| Level 1 — Subtle Drop | `rgba(0, 0, 0, 0.12) 0px 4px 16px 0px` | Card-elevated frames around promo cards on light bands.                          |
| Level 2 — Card Drop   | `rgba(0, 0, 0, 0.16) 0px 4px 16px 0px` | The ride-request form card on the hero; large content cards with embedded forms. |
| Level 3 — Pill Float  | `rgba(0, 0, 0, 0.16) 0px 2px 8px 0px`  | The floating white pill button (the one that floats over hero photography).      |

### Decorative Depth

- **Black bands as polarity-flip depth**: the brand uses pure black `{colors.primary}` mid-page bands to break the white-on-white rhythm. The polarity shift IS the depth cue.
- **Editorial illustrations as in-card depth**: every promo card has a single 4:3 illustration as its left or right column. The illustration's visual weight is part of the card's elevation read.
- **Pill geometry as micro-depth**: `{rounded.pill}` 999 px applied at varying button heights creates a stack of nested pills that reads as visual hierarchy.

## Shapes

### Border Radius Scale

| Token                | Value  | Use                                                                                                                      |
| -------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------ |
| `{rounded.none}`     | 0px    | Full-bleed hero bands, footer fill, raw image edges.                                                                     |
| `{rounded.md}`       | 8px    | Form-input fields inside the ride-request card.                                                                          |
| `{rounded.lg}`       | 12px   | Smaller secondary card chrome.                                                                                           |
| `{rounded.xl}`       | 16px   | Canonical card radius — promo cards, content cards, ride-request form card, annual-showcase card, large rounded buttons. |
| `{rounded.pill}`     | 999px  | The brand's signature interactive shape — every pill button, category chip, app-download pill, icon button.              |
| `{rounded.pill-tab}` | 36px   | The translucent-white tab-toggle pill on the hero (Ride / Drive).                                                        |
| `{rounded.full}`     | 9999px | Identical effect to `{rounded.pill}` for circular icon containers.                                                       |

### Photography Geometry

- **Editorial illustrations**: 4:3 landscape inside promo cards; 16:9 for full-width showcase frames.
- **Driver / rider portraits**: 4:5 portrait crop; framed by `{rounded.xl}` 16 px card chrome.
- **Annual showcase image**: 2:3 portrait at desktop, scaling to 4:3 at mobile. The image fills the card; the headline overlays the bottom.
- **Logo bar**: monochrome SVG vectors at consistent ~24 px height.
- **Avatars** (where used): square or `{rounded.full}` circle, never `{rounded.lg}` rounded-square.

## Motion

이 시스템은 그림자 없는 플랫 디자인이다. 모션도 같은 규율을 따른다 — **깊이를
흉내내지 않고, 읽는 것을 방해하지 않는다.**

| 토큰                      | 값                              | 용도                        |
| ------------------------- | ------------------------------- | --------------------------- |
| `--motion-rise`           | 20px                            | 리빌 시 올라오는 거리       |
| `--motion-duration`       | 560ms                           | 리빌·사진 호버              |
| `--motion-duration-fast`  | 200ms                           | 버튼/링크 등 인터랙션       |
| `--motion-duration-arc`   | 1400ms                          | 지도 호가 그려지는 시간     |
| `--motion-duration-scene` | 900ms                           | 제목·사진 전개              |
| `--motion-travel`         | 20px                            | 좌우 진입 거리              |
| `--motion-photo-scale`    | 1.08                            | 사진 확대 상한              |
| `--motion-stagger`        | 80ms                            | 같은 그리드 아이템 간 지연  |
| `--motion-ease`           | `cubic-bezier(0.16, 1, 0.3, 1)` | 빠르게 시작해 부드럽게 안착 |

**규칙**

- 2026-09-14 사용자 요청으로 상승 전용 제한을 대체한다. 제목 단어 마스크,
  좌우 전개, 사진 셔터·줌, 연혁선 드로잉을 페이지 내용에 맞게 조합한다.
  본문에는 blur·회전·원근 변형을 쓰지 않는다. 사진 확대는 최대 1.08배다.
- **한 번만 재생하고 되감지 않는다.** 스크롤을 오르내릴 때마다 다시 재생되면
  콘텐츠가 아니라 애니메이션이 주인공이 된다.
- 본문 이동은 20px 이하, 기본 전환은 560ms다. 사진·제목 연출은 900ms,
  장식선은 1400ms까지 허용한다. 폼은 마스크로 가리지 않는다.
- 첫 화면(히어로)은 스크롤을 기다리지 않고 마운트 직후 재생한다. 특히
  파트너십 문의 카드는 이 사이트의 전환 지점이라 관찰자에 의존시키지 않는다.
- 스태거는 한 그룹에서 6개까지만. 그 이상은 마지막 항목의 지연이 체감된다.
- `prefers-reduced-motion: reduce`면 전부 끈다(globals.css). 콘텐츠는 그대로
  보인다 — 모션을 끄는 것이지 내용을 숨기는 것이 아니다.
- **드로어(`nav-drawer`)는 `translateX`를 쓴다.** 리빌의 "translateY만" 규칙은
  읽는 도중에 일어나는 움직임에 대한 것이고, 드로어는 사용자가 누른 직후에
  일어나며 **어디서 들어와 어디로 나가는지**가 곧 그 UI의 설명이다. 거리는
  드로어 폭 전체지만 지속은 `--motion-duration-fast`(200ms)로 짧다.
  - **`visibility`는 지속시간이 아니라 지연으로 다룬다.** 닫힌 상태를
    `visibility: hidden`으로 둬야 보조기술·Tab·테스트에서 진짜로 빠지는데,
    전환에 duration을 주면 **열리는 첫 순간에 아직 `hidden`**이고 그 상태의
    `.focus()`는 에러 없이 무시된다. 드로어는 멀쩡히 열리고 Tab 가두기도
    동작해서, 키보드로 열었을 때만 포커스가 햄버거에 남는다 (CLAUDE.md §25).
- 사진은 프레임 안에서만 확대한다. 호버 효과는 정밀 포인터에만 적용한다.
- **지도 호 드로잉(`map-arc`)**에서 움직이는
  것은 변형이 아니라 `stroke-dashoffset`(선의 길이)이고, 선이 그려지는 방향
  자체가 "한국에서 뻗어나간다"는 그 섹션의 주장과 같다. 리빌보다 길게(1400ms)
  두는 이유는 눈이 경로를 따라갈 여유가 필요하기 때문이다. 상태는 조상
  `.reveal`이 소유하므로 관찰자를 새로 만들지 않는다.
  - `pathLength="1"`로 정규화해 호 길이와 무관하게 같은 시간에 완성된다.
  - **`vector-effect: non-scaling-stroke`와 함께 쓸 수 없다** — dash 길이가
    화면 px로 계산되면서 정규화와 어긋나 선이 `실선-공백-실선`으로 쪼개진다.
    `e2e/world-map.spec.ts`가 이 조합을 막는다 (CLAUDE.md §25).

**초기 상태가 `opacity: 0`이라는 점을 잊지 말 것.** 관찰이 어긋나면 그 블록은
사용자에게 존재하지 않는 것과 같다. `layout.tsx`의 `<noscript>` 오버라이드와
`e2e/motion.spec.ts`(스크롤 후 숨은 블록이 0개인지 검사)가 그 짝이다.

### 페이지별 모션 구성 (2026-09-14)

| 페이지      | 주요 연출                                                     |
| ----------- | ------------------------------------------------------------- |
| Home        | 단어 마스크, 매장 사진 셔터, 스크롤 사진 이동, 기존 지도 경로 |
| About       | 매장 칸 순차 점등, 가로·세로 연혁선 전개                      |
| Brands      | 메뉴 사진 순차 셔터·호버 확대, 간판 밝기 전개                 |
| System      | 좌측 진입, 운영 단계별 선 드로잉                              |
| Partnership | 문의 카드 우측 진입, 지원 항목·절차 순차 전개                 |
| Contact     | 연락 경로 선 전개, 링크 밑줄 반응, 도시 사진 스크롤 이동      |
| News / FAQ  | 기사 좌측 진입·호버 레일 / 답변 높이 전환·화살표 회전         |
| Privacy     | 본문 고정 페이드, 공통 스크롤 진행선                          |

제목 단어 간 공백은 마스크 바깥에 둔다. 제목의 접근 가능한 이름은 원문이다.
사진 스크롤 이동·상단 진행선·FAQ 높이 전환은 CSS 지원 시에만 적용한다.
미지원 환경에서도 콘텐츠와 네이티브 details 동작을 유지한다.
모바일에서는 사진 스크롤 이동과 호버 확대를 사용하지 않는다.
연속 시간 기반 반복 애니메이션은 없으며, 모션 감소·JS 비활성에서도 내용을 노출한다.

## Components

### Navigation drawer

**`nav-drawer`** — the mobile navigation, below `lg:` (1024 px).

- Slides in from the right over a `nav-scrim`, 288 px wide and full height. It is **not** an accordion under the header: an accordion pushes nothing and dims nothing, so the links read as content that appeared rather than a menu that opened. That is exactly how it shipped until 2026-09-08.
- **The scrim is what makes it a layer**, and the moment there is a scrim this is a modal. Five things then travel together — Esc closes, focus enters on open and returns to the hamburger on close, Tab cannot leave, the page behind does not scroll, and it closes itself if the viewport grows past `lg`. Behaviour lives in `useNavDrawer`; `e2e/nav-drawer.spec.ts` holds all five.
- It leaves ~100 px of scrim at 390 px. A drawer that covers the whole width is a page, not a drawer.
- Header row inside the drawer matches the header's own height (64 / 80 px) so the close button lands exactly where the hamburger was.
- **The CTA is pinned to the bottom, not appended to the list.** With four links, sitting it under the list leaves a large void beneath the pill and it reads as floating. Pinned, the drawer reads as three parts — head, links, action — and the CTA survives a list long enough to scroll. A hairline separates it, mirroring the header row.

**`nav-scrim`** — the dimming layer behind the drawer.

- Black at 60 % over the full viewport. Opaque would read as a new page; much lighter and it stops saying "the thing behind is out of reach". Clicking it closes; it is `aria-hidden`, because keyboard users close with Esc.

### Site popup (announcement modal)

**`site-popup`** — the global modal rendered by admin-authored popup content (plan.md A-5). Centered card over `nav-scrim` (same 60 % black treatment, click-to-close, `aria-hidden`) — it reuses the drawer's scrim rather than inventing a second one.

- Card chrome is `card-elevated`: background `{colors.canvas}`, text `{colors.ink}`, padding `{spacing.2xl}`, shape `{rounded.xl}`, Level 2 shadow (matches `ex-modal-card`'s spec, not Level 1 — a popup floats over the page the way the hero form card does, not the way an inline promo card sits flush).
- **Fixed card size**: `max-w-md` wide (`w-full` on `sm:` and up so it never shrinks to fit short content) and `h-[min(34rem,80dvh)]` tall, always — real-usage feedback (2026-09-10) said a popup without an image reading shorter/narrower than one with an image looked broken when flipping between them in the carousel below. `dvh` (not `vh`) so a mobile browser's address bar showing/hiding doesn't change the computed height mid-visit. The title is a fixed-height row, the body (`rich-text`, images included) is the only part that scrolls (`flex-1 overflow-y-auto`) if it doesn't fit, and the footer row stays pinned at the bottom. The card's outer size never changes with content — verified by measuring the rendered bounding box of both a short-body and a long-body popup at the same viewport and confirming they match exactly.
- Title in `{typography.display-sm}`, body in `rich-text` (below, scrollable per the fixed-size rule above). The optional CTA is `button-pill-primary` — a popup only ever has one action, so it never competes with a secondary pill.
- **Footer row** (when a CTA exists): "Don't show again today" checkbox on the left, CTA pill on the right (`justify-between`) — real-usage feedback (2026-09-10) said a single left-aligned CTA read as an afterthought. The CTA opens `target="_blank"` — the popup is an interruption over the current page, so its action shouldn't navigate the visitor away from what they were reading.
- Close control is a plain icon button top-right, `icon-button-circular` chrome, labelled "Close" for screen readers — never rely on the scrim click alone.
- **Carousel when more than one popup is active at once.** Previously the site picked only the single most-recently-published active popup and silently dropped the rest — real-usage feedback (2026-09-10, "I made two popups and only the last one shows") said every active one should be reachable. Two small `icon-button-circular` chevrons ("Previous/Next announcement") plus a row of dot indicators (`size-2 rounded-full`, active dot `{colors.ink}`, inactive `{colors.border}`) sit between the body and the footer, and only render when 2+ popups are active — a single active popup renders exactly as before, no controls. Navigating the carousel (arrows or a dot) does not count as dismissal; only Esc, the scrim, the close button, or the CTA does, and doing so marks **every currently-active popup** as seen for the session (and day-hidden, for whichever slide had its checkbox checked) — closing the widget means "I'm done with this batch", not "skip to the next slide".
- **The footer row has a fixed `min-h-[2.875rem]`** (46px, the same as `button-pill-primary`'s rendered height) whether or not the current slide has a CTA. Real-usage feedback (2026-09-10) was that the carousel controls sat at a visibly different height depending on the slide — measured, this was because a slide without a CTA has a short footer (just the checkbox) while a slide with a CTA has a tall one (the 46px pill), and since the body above is `flex-1`, that footer-height difference silently shifted where the body (and thus the controls) ended. Pinning the footer's minimum height removes the variable, so the controls land at the exact same pixel position regardless of which slide is showing.
- **Same five modal behaviours as `nav-drawer`** minus the desktop-auto-close (a popup does not become a drawer at any width): Esc closes, focus enters the card on open and returns to the trigger on close, Tab cannot leave the card, the page behind does not scroll. Behaviour lives in the shared `useModalBehavior` hook; `nav-drawer` layers its own fifth rule on top of the same hook.
- **Exposure: once per browser session per popup**, same as before — dismissing (Esc, scrim click, close button, or the CTA) writes `sessionStorage["dn-popup-seen:{id}"]` for each popup that was in the carousel, cleared when the tab's session ends. Chosen over `localStorage` "once ever" because admin content changes over time and a visitor who saw last month's announcement should still see this month's.
- **Opt-in day-scoped suppression, per popup.** Checking "Don't show again today" on the slide currently in view, then closing the widget, additionally writes `localStorage["dn-popup-hidden-until:{id}"]` = timestamp of the next local midnight for that one popup; while that timestamp is in the future, that popup stays hidden even across new tabs/sessions, and the stale entry is cleared once it expires (real-usage feedback, 2026-09-10). This is opt-in and per-`id` — checking it on one slide of a multi-popup carousel doesn't hide the others, and a visitor who closes without checking still sees the same popup again next tab/session, unchanged.
- A **new** popup (different `id`, i.e. the admin published a different row) is unaffected by any of the above — dismissing or hiding the current batch does not suppress a popup that becomes active later.
- Renders only the popups whose `starts_at`/`ends_at` window includes now (open-ended bounds mean "no limit" — see the schema). If none are active, nothing mounts — no empty scrim flicker.

### Buttons

These four are one implementation: `src/shared/ui/pill-button.ts` returns the
class string, and every CTA on the site calls it. They were ten copied class
strings until 2026-09-08, and the copies had drifted to two different vertical
paddings. **Vertical padding is `{spacing.md}` for all four — 12 + 20 + 12 = 44 px
of content plus two 1 px hairlines, so every pill renders 46 px tall and clears
the WCAG 2.2 touch target.** Horizontal padding is `{spacing.2xl}` for the three
labelled variants and `{spacing.md}` for the icon toggle, whose 20 px icon then
squares the box into a 46 px circle. `e2e/pill-button.spec.ts` measures the rendered height, on
desktop and on a 390 px viewport.

> The horizontal value is the one number here that was corrected rather than
> obeyed. The extracted spec read `{spacing.md} {spacing.md}` (12 px on both
> axes), which no button on the site has ever used and which renders a cramped
> pill; every CTA used 24 px. The document was wrong, so the document changed
> (CLAUDE.md §0). The vertical value went the other way: code had drifted to
> 14 px, which is not even on the `spacing` scale, so the code changed.

**`button-primary`** — the canonical black pill, the brand's conversion target.

- Background `{colors.primary}`, text `{colors.on-primary}`, label set in `{typography.button-md}`, padding `{spacing.md} {spacing.2xl}`, shape `{rounded.pill}` 999 px.

**`button-secondary`** — the white pill paired with the black primary on light surfaces.

- Background `{colors.canvas}` with a `{colors.surface-pressed}` hairline border, text `{colors.ink}`, same label and padding as `button-primary`, shape `{rounded.pill}`.

**`button-on-dark`** — the white pill that closes every black band.

- Background `{colors.canvas}`, text `{colors.ink}`, same label and padding as `button-primary`. On a black band the white pill _is_ the primary — the black-and-white hierarchy inverts with the surface, so there is no black pill inside a black band.

**`button-icon-toggle`** — the bordered circle holding a single icon; today only the mobile nav toggle (menu / close).

- Same surface and vertical box as `button-secondary`, horizontal padding also `{spacing.md}`, so the 20 px icon lands in a **46 × 46 circle**. It sits beside the header CTA, so **its height is not negotiable** — a button 4 px shorter than the pill next to it reads as a mistake, and that is how it shipped until 2026-09-08 (42 px).
- **The contents must be a 20 × 20 `block` SVG, not a text glyph.** `☰` and `✕` are drawn by whatever font the platform falls back to, and they came out visibly small inside the circle. A `block` SVG also takes the parent's height off line-height, so the 46 px is arithmetic rather than a coincidence of the type scale.
- Stroke `2` on `currentColor` with round caps, matching the select chevron's icon language at the larger size. Accessible name comes from `aria-label` on the button; the SVG is `aria-hidden`.

**`button-subtle`** — the gray secondary pill used for tertiary actions inside cards (e.g., "Learn more" / "Use Reserve").

- Background `{colors.canvas-soft}` (`#efefef`), text `{colors.ink}`, label in `{typography.button-md}`, padding `{spacing.md} {spacing.lg}`, shape `{rounded.pill}`.

**`button-floating`** — the white pill with a subtle drop-shadow that floats over a dark or photographic surface.

- Background `{colors.canvas}`, text `{colors.ink}`, padding `{spacing.md}`, shape `{rounded.pill}`. Carries a Level 3 pill-float shadow.

**`button-large-rounded`** — the bigger black call-to-action used inside the ride-request flow ("Yes, help me").

- Background `{colors.primary}`, text `{colors.on-primary}`, label in `{typography.button-large}`, padding `{spacing.lg} {spacing.xl}`, shape `{rounded.xl}` 16 px (not pill — the only black CTA that breaks the pill rule, used in the larger form context).

**`button-tab-translucent`** — the tab-toggle on the hero ride-request form (Ride / Drive).

- Background `{colors.canvas}`, text `{colors.ink}`, label in `{typography.body-md-strong}`, shape `{rounded.pill-tab}` 36 px (off-shape, deliberately tighter than the canonical 999 px pill).

### Cards & Containers

**`card-content`** — the canonical content card.

- Background `{colors.canvas}`, text `{colors.ink}`, padding `{spacing.2xl}`, shape `{rounded.xl}` 16 px. No shadow on the default state.

**`card-elevated`** — the content card with Level 1 subtle drop.

- Background `{colors.canvas}`, text `{colors.ink}`, same padding + shape as `card-content`. Shadow at Level 1.

**`card-soft-tinted`** — the gray-tinted card used as a sub-region inside the page (e.g., "Plan for later" callout).

- Background `{colors.canvas-soft}`, text `{colors.ink}`, padding `{spacing.2xl}`, shape `{rounded.xl}`.

**`promo-card-illustrated`** — the 2-column promo card with illustration on one side and copy on the other.

- Background `{colors.canvas}`, text `{colors.ink}`, padding `{spacing.2xl}`, shape `{rounded.xl}`. Headline in `{typography.display-md}` or larger.

**`promo-card-on-dark`** — the polarity-flipped promo card in black.

- Background `{colors.ink}`, text `{colors.on-dark}`, padding `{spacing.2xl}`, shape `{rounded.xl}`. Used for the "Drive with Uber" mid-page band.

**`request-form-card`** — the hero ride-request form chrome.

- Background `{colors.canvas}`, text `{colors.ink}`, padding `{spacing.lg}`, shape `{rounded.xl}`. Carries Level 2 card drop shadow.

**`request-form-input-row`** — the per-field row inside the request-form card.

- Background `{colors.canvas-soft}`, text `{colors.ink}`, padding `{spacing.lg}`, shape `{rounded.md}` 8 px. Hosts an icon + label + value.

**`showcase-image-card`** — the giant "GO•GET 2026" annual showcase card.

- Background `{colors.ink}`, text `{colors.on-dark}` overlay, padding `{spacing.3xl}`, shape `{rounded.xl}`. Display-xxl headline overlays the bottom of the image.

### Inputs & Forms

**`text-input`** — the canonical text input.

- Background `{colors.canvas-soft}`, text `{colors.ink}`, body in `{typography.body-md}`, padding `{spacing.lg}`, shape `{rounded.md}` 8 px.

**`text-input-on-soft`** — the nested input on a white card (slightly lighter fill).

- Background `{colors.canvas-softer}`, otherwise identical to `text-input`.

**`select-input`** — the native `<select>`, aligned with `text-input`.

- Fill, typography, padding and shape are identical to `text-input`. The
  browser's own dropdown arrow is suppressed (`appearance-none`) and replaced by
  a chevron in `{colors.mute}` inset `{spacing.lg}` from the right edge, so the
  icon sits on the same inset as the text instead of hugging the border. Right
  padding is increased to reserve the icon's track, and the icon is
  non-interactive (`pointer-events-none`) so the whole control still opens on
  click.

### Navigation

**`nav-bar`** — the sticky top nav.

- Background `{colors.canvas}` on light pages, switches to `{colors.ink}` on the rare dark page (e.g., Uber Eats hero). Padding `{spacing.lg} {spacing.3xl}`.

**`nav-link`** — the link row inside `nav-bar`.

- Text `{colors.ink}`, set in `{typography.body-md-strong}` 500 weight.

**`footer`** — the deep-black footer band.

- Background `{colors.primary}` (the brand's only true black surface), text `{colors.on-dark}`, padding `{spacing.3xl} {spacing.3xl}`. Body in `{typography.body-sm}`; column eyebrows in `{typography.body-md-strong}`.

### Signature Components

**`hero-band-light`** — the white hero with the ride-request card.

- Background `{colors.canvas}`, text `{colors.ink}`, padding `{spacing.3xl} {spacing.3xl}`. Headline in `{typography.display-xxl}` (52 px / 700) on the left; `request-form-card` on the right.

**`hero-band-dark`** — the rare black hero (used on Uber Eats and Drive landing).

- Background `{colors.ink}`, text `{colors.on-dark}`, padding `{spacing.3xl} {spacing.3xl}`. Same display-xxl headline scale; CTA inverts to `button-secondary` white pill.

**`category-button`** — the horizontal-scroll category row ("Reserve / Rentals / Teens / Group rides").

- Background `{colors.canvas-soft}`, text `{colors.ink}`, label in `{typography.body-sm-strong}`, padding `{spacing.sm} {spacing.lg}`, shape `{rounded.pill}`. An icon precedes the label.

**`faq-row`** — the FAQ accordion item.

- Background `{colors.canvas}`, text `{colors.ink}`, question in `{typography.body-md-strong}`, padding `{spacing.lg}` 0. No card chrome — hairline dividers between rows.

**`app-download-pill`** — the "Download the Rider app" / "Download the Driver app" pill.

- Background `{colors.ink}`, text `{colors.on-dark}`, label in `{typography.body-md-strong}`, padding `{spacing.md} {spacing.xl}`, shape `{rounded.pill}`.

**`icon-button-circular`** — the round icon container used in the nav and inside the ride-request card.

- Background `{colors.canvas-soft}`, dark icon, shape `{rounded.full}`. No label.

### Links

**`link-blue`** — the system-default browser-blue link inside legal / footer fine print.

- Text `{colors.link}` (`#0000ee`), body in `{typography.body-md}`.
- **Fine print only.** `#0000ee` is the system's single chromatic and it is
  spent on legalese on purpose — a marketing link painted with it reads as a
  third colour and competes with the black/white CTA hierarchy. Marketing
  surfaces use `link-editorial` instead.

**`link-editorial`** — the inline text link inside marketing copy: section
bodies, brand cards, contact routes.

- Text `{colors.ink}`, label in `{typography.body-md-strong}`, always
  underlined (`underline-offset-4`). The underline, not colour, is what marks
  it as a link — that is what keeps the palette monochrome.
- Never inside a dark band (`link-on-dark`) or a footer column (`link-mute`).
- It is a link, not a button: when the action is the page's primary
  conversion, use `button-pill-primary`.

**`link-on-dark`** — the white link inside dark bands.

- Text `{colors.on-dark}`, body in `{typography.body-md}`.

**`link-mute`** — the muted gray link inside footer columns.

- Text `{colors.hairline-mid}`, body in `{typography.body-md}`.

**`link-mute-soft`** — the lightest gray link, used for low-priority secondary text on dark surfaces.

- Text `{colors.mute}`, body in `{typography.body-md}`.

### Rich text (admin content)

**`rich-text`** — the render style for admin-authored HTML (`body_html` on announcements, FAQs, popups, privacy versions). The editor's allowed-tag whitelist and this mapping **must stay in exact sync** — `double-n-admin`'s `sanitize.ts` and this list are the two halves of one contract:

| Tag            | Maps to                                                                                                                                                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `<p>`          | `{typography.body-md}`, `{colors.body}`, `{spacing.lg}` bottom margin (0 on the last child).                                                                                                                                               |
| `<h2>`         | `{typography.display-sm}`, `{colors.ink}`, `{spacing.xl}` top margin / `{spacing.md}` bottom.                                                                                                                                              |
| `<h3>`         | `{typography.body-lg}` at weight 700, `{colors.ink}`, `{spacing.lg}` top / `{spacing.sm}` bottom.                                                                                                                                          |
| `<ul>`, `<ol>` | `{typography.body-md}`, disc/decimal markers in `{colors.mute}`, `{spacing.lg}` left indent, `{spacing.sm}` row gap.                                                                                                                       |
| `<li>`         | Inherits the list's typography — no extra chrome.                                                                                                                                                                                          |
| `<a>`          | `link-editorial` (above) — `{colors.ink}`, always underlined. Never `link-blue`; admin content is marketing surface, not legal fine print.                                                                                                 |
| `<strong>`     | Weight 700, colour unchanged.                                                                                                                                                                                                              |
| `<em>`         | Italic, colour unchanged.                                                                                                                                                                                                                  |
| `<img>`        | `next/image`-equivalent block treatment: full container width, `{rounded.md}` corners, `{spacing.lg}` vertical margin. Alt text is mandatory at the admin layer (Tiptap requires it before insert) — this layer never adds a fallback alt. |
| `<br>`         | Line break only, no margin.                                                                                                                                                                                                                |

- **No other tags exist in the contract.** `double-n-admin`'s sanitizer strips everything else before it ever reaches this database — this table has no row for `<script>`, `<iframe>`, `<style>`, or any `on*` attribute because they cannot arrive. If a new tag is ever allowed on the editor side, this table changes in the same commit as `sanitize.ts` (§25-style drift otherwise: a tag renders in the editor, gets sanitized on save, and silently vanishes on the public site — CLAUDE.md §25 already has one incident in this shape for typography tokens).
- Applied via a single `.rich-text` utility class in `globals.css` (descendant selectors on the tags above), not per-tag Tailwind classes in JSX — the HTML string is opaque to React, so there is nowhere to attach per-tag classes.
- Max width follows the surrounding prose column (`max-w-xl`/`max-w-2xl` per page), never full-bleed — admin paragraphs are body copy, not layout.

### Examples (illustrative)

> Auto-derived kit-mirror demonstration surfaces (`scripts/derive-examples-block.mjs`). Each `ex-*` entry references brand-native primitives so downstream consumers (`/preview-design`, `/generate-kit`) re-skin the same 10 surfaces consistently. `TO_FILL` markers indicate missing primitives — resolve in the LLM judgment pass.

**`ex-pricing-tier`** — Default Pricing tier card. Re-uses feature-card chrome with brand canvas-soft surface.

- Properties: `backgroundColor`, `textColor`, `borderColor`, `rounded`, `padding`

**`ex-pricing-tier-featured`** — Featured/highlighted tier — polarity-flipped surface (dark fill + light text in light mode, light fill + dark text in dark mode).

- Properties: `backgroundColor`, `textColor`, `rounded`, `padding`

**`ex-product-selector`** — What's Included summary card — re-purposed for SaaS / B2B verticals (NOT a literal product gallery).

- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-cart-drawer`** — Subscription summary — re-purposed for SaaS / B2B (line items per add-on, not literal cart).

- Properties: `backgroundColor`, `rounded`, `padding`, `item-divider`

**`ex-app-shell-row`** — Sidebar nav row inside the App Shell example. Active state uses brand primary as the indicator.

- Properties: `backgroundColor`, `activeIndicator`, `rounded`, `padding`

**`ex-data-table-cell`** — Default data-table th + td chrome. Header uses mono-caps eyebrow typography; body uses body-sm.

- Properties: `headerBackground`, `headerTypography`, `bodyTypography`, `cellPadding`, `rowBorder`

**`ex-auth-form-card`** — Sign-in / sign-up card. Re-uses feature-card chrome with text-input primitives inside.

- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-modal-card`** — Modal dialog surface — same chrome as feature-card with elevated shadow.

- Properties: `backgroundColor`, `rounded`, `padding`

**`ex-empty-state-card`** — Empty-state illustration frame.

- Properties: `backgroundColor`, `rounded`, `padding`, `captionTypography`

**`ex-toast`** — Toast notification surface — feature-card shape + medium shadow.

- Properties: `backgroundColor`, `rounded`, `padding`, `typography`

## Do's and Don'ts

### Do

- Reserve `{colors.primary}` (`#000000`) for every primary CTA pill. One black pill per visible viewport is the brand's whole conversion story.
- Use `{rounded.pill}` 999 px on every interactive element (buttons, chips, app pills). The pill IS the brand's geometric signature.
- Render cards in `{rounded.xl}` 16 px — promo cards, content cards, the ride-request form card, the annual-showcase card all share this radius.
- Set every headline in `{typography.display-*}` weight 700 in sentence-case. The display face never carries body copy.
- Use polarity-flipped black promo bands mid-page to break up white-on-white rhythm. The polarity shift IS the depth cue.
- Anchor every promo card with a 4:3 editorial illustration; never use generic stock imagery.

### Don't

- Don't introduce a second brand accent colour (orange, blue, green). The brand's entire UI is black-and-white plus grayscale; new accents flatten the system.
- Don't render the primary CTA as a `{rounded.xl}` rectangle except inside the larger ride-request flow (where `button-large-rounded` is the documented exception).
- Don't use all-caps display headlines. Sentence-case is the voice; uppercase is restricted to rare eyebrow tags.
- Don't drop a soft drop-shadow on every card. The brand uses Level 0 flat as the default; shadow is reserved for the floating pill and the ride-request form.
- Don't reduce the brand to its illustration system alone. The pill geometry + black/white duet carries the brand even without illustrations.
- Don't tighten or loosen letter-spacing on the display face. The brand never letter-spaces; default tracking is part of the voice.
- Don't use `{rounded.full}` 9999 px for square cards — the pill 999 px and full 9999 px effects are identical for interactive elements, but cards stay at `{rounded.xl}` 16 px.

## 원본에서 벗어난 지점

Uber DESIGN.md는 모빌리티 슈퍼앱의 마케팅 웹을 분석한 것이고, 우리는 F&B 프랜차이즈
본사 사이트다. 아래는 의도적으로 바꾼 지점이며, 이유 없이 원본을 벗어나지 않는다.

| 원본                                           | double-n                              | 이유                                                                                                                                                                                                     |
| ---------------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 제3의 색 없음 (완전 흑백)                      | `ember` 액센트 1개 추가               | 무채색만으로는 식욕이 죽는다. 단 **CTA에는 쓰지 않는다** — 흑백 CTA 위계를 깨뜨리기 때문. 강조 수치·배지·활성 상태 전용                                                                                  |
| 에디토리얼 4:3 **일러스트** (라이더·차·주차장) | 4:3 **사진** (곱창·숯불·매장·조리)    | 무채색 시스템이 색을 전부 사진에 양보하는 구조는 그대로 계승. 일러스트 대신 실제 매장/음식 사진이 그 자리를 채운다                                                                                       |
| 히어로의 ride-request 폼 카드                  | 히어로의 **partnership inquiry 카드** | 같은 역할 — 방문 즉시 전환. 국가 선택 + 연락처 + 검정 pill CTA를 `rounded.xl` 카드에 담는다                                                                                                              |
| 흑백 밴드 교차 리듬                            | 그대로 계승                           | 검정 밴드에 **0% closure·27 stores** 같은 수치와 Vietnam 진출 콜아웃을 싣는다                                                                                                                            |
| `UberMove` / `UberMoveText` (독점)             | **Inter** 700 / 400·500               | 원본 문서의 권장 대체 폰트. 영어 전용 사이트라 한글 폰트 부담이 없어 선택 폭이 넓다. `next/font/google`로 로드                                                                                           |
| 다국어 슈퍼앱                                  | **영어 전용**                         | 한국어·베트남어 사용 금지. `lang="en"` 고정, 한글 폰트 로드하지 않음                                                                                                                                     |
| 모바일 메뉴가 **full-screen 오버레이**         | 오른쪽 **드로어 + 스크림**            | 원본은 슈퍼앱 허브라 메뉴 항목이 많아 전체 화면이 맞지만, 여기는 링크 4개 + CTA 1개다. 전체 화면을 덮으면 그 다섯 줄을 위해 페이지가 통째로 사라진다. 드로어는 뒤 페이지를 남겨 "잠깐 덮었다"를 보여준다 |
| (지도 없음)                                    | 검정 밴드 위 **도트 세계 지도**       | 마스터 프랜차이즈 유치가 1차 목표라 "어디서 출발해 어디로 가는가"가 곧 제안이다. 흑백 도트 + ember 강조로 밴드 규율 안에 들어온다                                                                        |

### 스톡 사진 사용 규칙 (콘텐츠 하드 제약)

고객사 사진이 부족해 무료 이미지를 섞어 쓴다. **라이선스보다 배치가 더
중요하다** — 이 사이트는 "27개점 폐업률 0%"를 근거로 마스터 파트너를 모집하고,
남의 매장·음식 사진을 그 근거 자리에 놓으면 실적을 위조하는 셈이다.

- **CC0 또는 퍼블릭 도메인만 쓴다.** 출처 표기 의무가 있는 라이선스(CC-BY 등)는
  기업 사이트 하단에 크레딧 줄을 만들어야 해서 채택하지 않는다. 출처·라이선스는
  `shared/constants/assets.ts`의 `STOCK`에 필수 필드로 기록한다.
- **쓸 수 있는 자리**: 실재하는 도시 풍경(서울·호치민), 추상 텍스처(숯불).
  주장을 하지 않는 사진이다.
- **쓸 수 없는 자리**: 매장 외관·내부, 곱창을 비롯한 메뉴, 직원·교육 장면.
  여기는 고객사 실사진으로만 채운다. 사진이 없으면 그래픽으로 대체하고,
  없는 것을 남의 사진으로 메우지 않는다.
- **캡션이 구분을 짓는다.** 스톡 사진에는 그것이 우리 것이 아님이 드러나는
  캡션을 단다(예: "Ho Chi Minh City. No store here yet"). alt에도
  "our store/our dish"라고 쓰지 않는다.
- `STOCK`은 `ASSETS`(고객사 자산)와 **분리한다.** 섞이면 다음 사람이 어느 쪽이
  실제 자산인지 알 수 없다.
- **CC0 확인으로 끝나지 않는다 — 사진에 찍힌 건축물의 저작권을 따로 본다.**
  한국 저작권법 제35조의 파노라마 자유는 **비영리 목적에만** 적용되고
  "복제물을 판매할 목적"에는 적용되지 않는다. 이 사이트는 상업적 기업
  사이트다. Wikimedia Commons는 이 경우 파일 페이지에
  `{{NoFoP-South Korea}}` 템플릿을 붙여 두므로, **한국 건축물이 담긴 사진을
  채택하기 전에 파일 위키텍스트에서 `NoFoP`를 검색한다**
  (`?action=raw`로 받아 `grep NoFoP`). 태그가 있으면 원칙적으로 피하고,
  제35조의3(부수적 복제)에 해당한다고 판단해 쓰려면 그 판단 근거를
  이 문서에 남긴다.
- **크롭이 판단을 바꾼다.** 위 경고문은 "저작물에 초점을 맞추도록 프레이밍하는
  것도 침해"라고 명시한다. 원본에서는 부수적이던 건물이 프레임에 맞춘 크롭 후
  주역이 되는 일이 실제로 있었다(2026-09-08, `plan.md` "남은 것" 0번) —
  **크롭한 결과물을 보고 판단한다. 원본을 보고 판단하지 않는다.**

### 텍스처 밴드 (검정 밴드 위의 사진 텍스처)

이 시스템은 그림자 없는 플랫 디자인이다. 배경 텍스처는 **예외**이고 아래를
지킬 때만 허용한다.

- **텍스트 영역 위에서는 텍스처가 0%여야 한다.** 불투명도를 낮추는 것으로
  대비를 맞추려 하지 말고, 그라디언트 마스크로 텍스트 쪽을 완전히 비운다
  (`.texture-fade-right`, globals.css).
- 최대 불투명도 **0.35**, 그리고 텍스트에서 먼 쪽에서만.
- **`ember` 텍스트가 있는 밴드에는 쓰지 않는다.** 숯불 사진(`STOCK.charcoal`)의
  가장 밝은 화소 위에서 실측한 값이다:

  | 불투명도 | 흰 텍스트 | `ember` 텍스트 |
  | -------- | --------- | -------------- |
  | 0.10     | 7.90:1    | **1.76:1**     |
  | 0.18     | 5.27:1    | **1.17:1**     |
  | 0.22     | 4.52:1    | **1.01:1**     |

  잉걸불 사진의 밝은 화소와 `ember`(#d6431b)가 사실상 같은 색이라 **어떤
  불투명도에서도 대비가 나오지 않는다.** `StatBand`(0% closure를 ember로
  강조하는 밴드)에 이 텍스처를 깔 수 없는 이유이고, 이건 취향이 아니라 측정값이다.

- 좁은 화면에서는 텍스트가 단을 꽉 채워 마스크로 비울 자리가 없으므로
  **`md:` 미만에서는 텍스처를 끈다.**

### nav-link-active (현재 페이지 표시)

원본 `nav-link` 스펙에는 활성 상태가 없다. 원본은 슈퍼앱 마케팅 허브라 상단
링크가 서로 다른 제품군으로 흩어지지만, 우리는 5페이지짜리 단일 서사라
"지금 어디에 있는지"가 실제로 도움이 된다.

| 상태           | 데스크톱 인라인 네비                                      | 모바일 메뉴                             |
| -------------- | --------------------------------------------------------- | --------------------------------------- |
| 기본           | `{colors.body}` 텍스트, 호버 시 `{colors.ink}`            | `{colors.ink}` 텍스트                   |
| **활성(현재)** | `{colors.ink}` 텍스트 + 라벨 아래 `{colors.ember}` 2px 바 | `{colors.ink}` + 행 왼쪽 `ember` 2px 바 |

- **ember를 쓰는 근거**: 이 색의 허용 용도가 "강조 수치·배지·**활성 상태**"다
  (원본에서 벗어난 지점 표 1행). CTA가 아니므로 흑백 CTA 위계를 건드리지 않는다.
- **색만으로 구분하지 않는다.** 색(회색→검정)과 표시자(바) 두 가지가 함께 바뀌고,
  `aria-current="page"`가 스크린리더에 같은 사실을 전달한다 (CLAUDE.md §24).
- **굵기는 바꾸지 않는다.** 활성 항목만 굵어지면 라벨 폭이 달라져 페이지를
  옮길 때마다 네비 전체가 미세하게 흔들린다. (지금은 `body-md-strong` 토큰이
  `@theme`에 매핑돼 있지 않아 굵기 변화가 아예 렌더되지도 않는다 —
  "알려진 공백" 참고.)
- 활성 판정은 `isNavItemActive`(`shared/constants/routes.ts`)가 단독으로 한다.
  하위 경로(`/brands/x`)도 활성으로 보되 홈은 예외다 — `/`는 모든 경로의
  접두사라 접두사 규칙을 적용하면 모든 페이지에서 홈이 활성이 된다.

### world-map (도트 확장 지도)

`WorldMap`(`shared/components/world-map.tsx`) — 검정 밴드(`{colors.ink}`) 안에서만
쓴다. 흰 배경에 올리면 도트 대비가 무너진다.

| 요소           | 값                                                           |
| -------------- | ------------------------------------------------------------ |
| 육지 도트      | `fill-white/20`, 반지름 0.75 (뷰박스 단위), 3° 격자          |
| 모집 권역 호   | `stroke-white/25`, 굵기 1                                    |
| 모집 권역 노드 | `fill-white/35`, 반지름 1.4                                  |
| 확장 시장 호   | `{colors.ember}`, 굵기 1.6 — 지도에서 유일하게 강조되는 경로 |
| 확장 시장 노드 | `fill-primary` + ember 테두리 0.8, 반지름 1.9                |
| 본사 노드      | `{colors.ember}` 채움, 반지름 2.4 + 헤일로 4.6/7.6           |
| 라벨           | HTML `{typography.caption}` + `tracking-eyebrow`, `sm:` 이상 |

**뷰박스 단위(1단위 = 경위도 1°)는 토큰화 대상이 아니다.** px/rem 디자인 토큰과
좌표계가 다르므로 위 값들은 컴포넌트 상수로 둔다. 반대로 지도 위 **텍스트**는
SVG 안에 두지 않는다 — 화면 폭에 따라 같이 축소돼 모바일에서 읽을 수 없게 되므로,
퍼센트로 얹은 HTML `<span>`에 타이포 토큰을 쓴다.

**이 지도가 주장하는 것과 하지 않는 것.** ember 채움 = 실제 운영(서울·27개점),
ember 테두리 = 파트너 논의 단계(베트남), 흰 테두리 = **마스터 파트너를 찾는 권역일
뿐 진출이 아니다.** 범례가 이 구분을 글로 못박고, `e2e/world-map.spec.ts`가 범례
존재를 검사한다. 점을 진출로 읽히게 하면 사실과 다른 주장이 된다 (CLAUDE.md §7).

### store-tally (27개점 집계 그래픽)

`StoreTally`(`shared/components/store-tally.tsx`) — 매장 수와 폐업 수를 **칸으로**
보여주는 흰 배경 그래픽. `/about`의 "Where the number comes from" 섹션에만 쓴다.

| 요소         | 값                                                                            |
| ------------ | ----------------------------------------------------------------------------- |
| 열린 매장 칸 | `{colors.ink}` 채움, `aspect-square`, `rounded-[3px]`, 9열 그리드(27칸 = 9×3) |
| 폐업 자리    | 칸 없음. `{colors.surface-pressed}` 헤어라인 레일 하나로만 표시               |
| 라벨         | `{typography.caption}` + `tracking-eyebrow` + 대문자                          |
| 수치         | `{typography.display-md}`                                                     |

- **칸 개수는 `STORE_COUNT` 상수에서 온다.** 27을 마크업에 적지 않는다 —
  `company.test.ts`가 `KEY_STATS`의 "Stores in operation" 값과 이 상수가 같은지
  검사한다. 두 곳이 어긋나면 사이트가 서로 다른 매장 수를 말하게 된다.
- **폐업 줄에 칸을 그리지 않는 것이 이 그래픽의 논지다.** 0을 0개의 칸으로
  보여주는 것이 "0%"라는 글자보다 강하다. 빈 레일을 회색 칸으로 채우면
  "폐업한 매장이 있다"로 읽히므로 채우지 않는다.
- `role="img"` + `aria-label`로 요약을 주고 개별 칸은 `aria-hidden`으로 감춘다.
  칸 27개가 스크린리더에 하나씩 읽히면 소음이다 (CLAUDE.md §24).

### 자산은 한 자리에서만 쓴다 (콘텐츠 하드 제약)

**[2026-09-08]** 고객사 사진이 9장뿐이라 여러 페이지에서 같은 사진을 돌려썼고,
사용자가 "매장 4장이 세 페이지에 다 나오고 곱창 팬이 두 페이지에 중복된다"고
지적했다. 사진이 적은 것을 재사용으로 감추면 **사이트가 작아 보이는 게 아니라
성의 없어 보인다.** 그래서 **사진 한 장은 사이트 전체에서 한 자리에만 쓴다.**

| 자산               | 유일한 자리                           |
| ------------------ | ------------------------------------- |
| `store-01`~`04`    | `/` 히어로 아래 4열 스트립            |
| `dish-hero`        | `/` 브랜드 카드                       |
| `signboard`        | `/brands` "The room" 검정 밴드        |
| `dish-01`~`03`     | `/brands` "The dish" 갤러리           |
| `stock/seoul-*`    | `/contact` 본사 섹션                  |
| `stock/ho-chi-*`   | `WorldMap` 팝오버 (지도 부속)         |
| `stock/charcoal-*` | `StatBand`·CTA 배경 텍스처 (`alt=""`) |

- **예외는 배경 텍스처와 지도 부속뿐이다.** 둘 다 장식이고 `alt`가 비어 있거나
  지도의 일부라 "또 그 사진"으로 읽히지 않는다. 컴포넌트가 여러 페이지에서
  재사용되므로 자리 수로 세지 않는다.
- **자리가 비면 사진을 돌려쓰지 말고 내용을 바꾼다.** 이 규칙 때문에 비게 된
  자리는 그래픽(`StoreTally`)이나 레이아웃 변경으로 채웠다:
  `/about` 증거 섹션 → `StoreTally`, `/system` 입지 섹션 → 기준 목록을 오른쪽
  열로, `/system` "How we grow" → 2열 `dl` 전체 폭, `/contact` 마감 CTA →
  1열 텍스트.
- 고해상도 원본이나 새 사진이 들어오면 이 표에 자리를 먼저 적고 코드를 고친다.

### 주장은 한 페이지가 소유한다 (콘텐츠 하드 제약)

**[2026-09-08]** 사용자가 "랜딩·About·Global Partnership 내용이 중복된다,
세계 지도 UI도 여러 곳에 있다"고 지적했다. 실측해 보니 세 종류였다.

1. **컴포넌트가 통째로 두 번** — 문의 폼(홈 + `/partnership`, 문장 22개 동일),
   세계 지도 + 시장 카드 + 범례(홈 + `/partnership`, 7개), StatBand(홈 +
   `/about`, 7개).
2. **같은 주장을 세 페이지가 각각** — 트레이닝·슈퍼바이징·상생이
   `/about`(철학)·`/system`(방법론)·`/partnership`(혜택)에. "Headquarters and
   franchisees grow together."는 **문장까지 그대로** 세 곳에 있었다.
3. **반복이 맞는 것** — "27개점 / 폐업 0"은 6페이지 전부에 나온다. 이 사이트의
   유일한 설득 근거이므로 반복이 정상이다. CTA와 법인 정보도 마찬가지다.

1·2만 문제다. 그래서 **주장마다 소유 페이지를 정한다.**

| 주장·요소                     | 소유 페이지    | 다른 페이지에서는                          |
| ----------------------------- | -------------- | ------------------------------------------ |
| 세계 지도(`WorldMap`)         | `/`            | 사실만 카드로, 지도는 홈으로 링크          |
| 전체 문의 폼                  | `/partnership` | 홈은 `compact` 2필드 카드                  |
| StatBand(27/0%/13/2021)       | `/`            | `/about`은 `StoreTally`가 같은 수치를 맡음 |
| 시스템 방법론(입지·교육·상생) | `/system`      | `/partnership`은 "파트너가 받는 것"만 짧게 |
| 브랜드 서사(요리·인테리어)    | `/brands`      | 홈은 카드 한 장 요약                       |
| 회사 정체성·연혁              | `/about`       | —                                          |
| 법인 정보                     | `/contact`     | `/about` 회사 정보 밴드에도 유지(정보성)   |

- **같은 문장을 두 페이지에 쓰지 않는다.** 같은 사실을 말해야 하면 그 페이지의
  독자에게 맞게 다시 쓴다. 예: 상생 모델을 `/system`은 "매장이 어려우면
  운영자와 함께 푼다", `/partnership`은 "살아남지 못할 매장을 여는 대가는 받지
  않는다"로 각각 쓴다.
- **문장을 다시 쓸 때 없는 사실을 만들지 않는다.** 이 정리를 하다가 "수수료
  구조가 매장 존속에 연동된다", "권역마다 전담 담당자를 지정한다"처럼 사업
  계획서에 없는 구체값을 쓸 뻔했다 (CLAUDE.md §7). **표현만 바꾸고 주장은
  그대로 둔다.**
- `e2e/content-overlap.spec.ts`가 헤더·푸터를 뺀 본문에서 두 페이지에 그대로
  반복되는 문장을 잡는다. 예외는 그 파일의 목록에 근거와 함께 적는다.

### 영어 전용 규칙 (콘텐츠 하드 제약)

- 모든 사용자 노출 텍스트는 **영어만**. 한국어·베트남어 금지.
- 브랜드명은 **BYEOKDOL GOPCHANG** (전면 음차)로 고정한다. 표기를 바꾸면 로고·URL·
  타이틀·본문이 전부 흔들리므로 이 파일이 단일 소스다.
- `Gopchang`은 번역하지 않고 고유명사로 쓰고, 첫 등장 시 짧은 설명을 붙인다
  (예: _Gopchang is Korean-style grilled beef intestine_). `beef small intestine`을
  전면에 내세우면 진입장벽이 된다. 설명을 em dash로 끼워 넣지 않는다 —
  아래 "카피 톤 규칙" 참고.
- 회사명 영문 표기: **Double N Corporation**.
- 주소·법인 정보도 영문으로 표기한다.

### 카피 톤 규칙 (AI 말투 금지)

**[2026-09-08]** 사용자가 사이트 전체를 읽고 "AI 말투 냄새가 난다"고 지적했다.
원인을 세어 보니 특정 수사 장치가 **문서 전반에 기계적으로 반복**되고 있었다.
장치 하나하나는 문제가 아니고, 같은 장치가 페이지마다 반복되는 밀도가 문제다.
그래서 금지가 아니라 **상한**으로 규정한다. `e2e/copy-voice.spec.ts`가 강제한다.

| 패턴                       | 상한       | 예시 (고치기 전 → 후)                                                               |
| -------------------------- | ---------- | ----------------------------------------------------------------------------------- |
| em dash(`—`) 삽입구·전환   | 페이지당 0 | `the closure rate is what it is — not scale` → `why the closure rate is what it is` |
| 부정 후 정정 (`not X…`)    | 페이지당 1 | `A system, not a slogan.` → `The same playbook, twenty-seven times.`                |
| 한 문장 안 `the same` 3회+ | 페이지당 0 | `the same three proteins, the same fire` → `over the same fire`                     |

- **em dash는 본문에서 쓰지 않는다.** 마침표·쉼표·콜론·괄호로 대체된다.
  괄호가 어색하면 문장을 둘로 나눈다. 예외는 `<title>`·OG `alt` 같은 **메타데이터
  구분자**뿐이고, 그건 화면 본문이 아니므로 센서도 보지 않는다.
- **부정 후 정정**(`X, not Y` / `isn't just X, it's Y` / `Not X. Y.`)은 힘이 있는
  대신 반복되면 바로 티가 난다. 페이지마다 **가장 정보량이 큰 하나만** 남긴다.
  `/system`은 `We don't franchise everywhere. We franchise where the numbers
work.`를 남기고 나머지 5개를 긍정문으로 바꿨다.
- **세 항목 나열(tricolon)** 자체는 막지 않는다. 실제로 셋인 것(입지·트레이닝·
  슈퍼바이징)을 셋으로 쓰는 것은 정보다. 다만 **같은 문장에서 `the same`을 세 번
  반복**하는 식의 운율용 반복은 뺀다.
- 고칠 때 **문장을 짧게 만드는 방향**을 택한다. 위 사례 대부분은 수사를 걷어내면
  글자 수가 줄었고, 사실만 남았다.

> 규칙을 어겨야 할 문장이 나오면 우회하지 말고 이 표의 상한을 고친다. 근거를
> 남기지 않고 센서를 비활성화하지 않는다 (CLAUDE.md §0).

## Next.js / Tailwind 매핑

> 위 프론트매터의 순수 토큰을 Next.js 16 + Tailwind v4 + shadcn/ui에 연결하는 절차.
> 이 절차는 베이스 브랜드가 바뀌어도 그대로 재사용한다.

- `colors.*` → `src/app/globals.css`의 `@theme`/`:root`에 CSS 변수로 선언한다.
  shadcn 표준 슬롯이 있는 개념은 새 이름을 만들지 않고 **슬롯 값 자체를 교체**한다:
  `ink`→`--foreground`, `canvas`→`--background`, `canvas-soft`→`--muted`,
  `primary`(#000000)→`--primary`, `hairline-mid`→`--border`.
  표준 슬롯에 없는 것만 커스텀 토큰으로 추가한다 — `--color-ember`, `--color-ember-deep`, `--color-ember-soft`, `--color-black-elevated`.
- `typography.*` → 기본 스케일에 없는 크기는 컴포넌트에 임의값으로 적지 않고
  `--text-<name>`(+`--line-height`/`--font-weight`) 하위 속성으로 선언한다.
  Uber 스케일은 52/36/32/24/20px 디스플레이라 Tailwind 기본과 어긋나므로
  `--text-display-xxl` ~ `--text-display-sm`을 명명 토큰으로 만든다.
- `rounded.*` → `--radius-*`를 덮어쓴다. **`pill: 999px`가 이 시스템의 시그니처**이므로
  `--radius-pill: 999px`를 선언하고 모든 인터랙티브 요소에 `rounded-pill`을 쓴다.
  카드는 `xl`(16px). 탭 토글만 `pill-tab`(36px).
- `spacing.*` → 4px 배수 스케일이라 Tailwind 기본과 일치한다. 별도 토큰화 없이
  `p-4`, `gap-6` 등을 그대로 쓴다.
- 폰트는 `next/font/google`의 Inter를 `--font-sans`로 연결한다. `@font-face`를
  CSS에 직접 선언하지 않는다.
- `components.*`는 실제 React 컴포넌트명과 1:1 대응시킨다. 여러 곳에서 쓰면
  `shared/components`, 특정 feature 전용이면 `features/<feature>/components`,
  shadcn 프리미티브는 `shared/ui`.

### 컴포넌트 매핑 표

구현하면서 채운다. 매핑되지 않은 것은 "미구현"으로 남긴다.

| DESIGN.md 키             | React 컴포넌트           | 위치                                                                  | 상태                                                               |
| ------------------------ | ------------------------ | --------------------------------------------------------------------- | ------------------------------------------------------------------ |
| nav-bar                  | `SiteHeader`             | `shared/components/site-header.tsx`                                   | 완료 (모바일 햄버거 포함)                                          |
| nav-drawer / nav-scrim   | `MobileNavDrawer`        | `shared/components/mobile-nav-drawer.tsx` + `hooks/use-nav-drawer.ts` | 완료 — 스크림·Esc·포커스 가두기·스크롤 잠금·데스크톱 복귀          |
| nav-link-active          | `SiteHeader` 내부        | `shared/components/site-header.tsx`                                   | 완료 — 데스크톱 밑줄 바 / 모바일 좌측 바 + `aria-current`          |
| footer                   | `SiteFooter`             | `shared/components/site-footer.tsx`                                   | 완료                                                               |
| partnership-inquiry-card | `PartnershipInquiryCard` | `shared/components/partnership-inquiry-card.tsx`                      | 완료 — Server Action 연결, Supabase 미설정 시 이메일 폴백          |
| stat-band                | `StatBand`               | `shared/components/stat-band.tsx`                                     | 완료                                                               |
| brand-card               | (인라인)                 | `app/page.tsx`(요약), `app/brands/page.tsx`(심화)                     | 두 곳 모두 인라인 구현 — 브랜드가 늘면 별도 컴포넌트로 승격        |
| market-map               | `WorldMap` + `ul` 인라인 | `shared/components/world-map.tsx`                                     | 완료 — 도트 세계 지도 + 시장 카드. 홈/파트너십 두 곳에서 재사용    |
| store-tally              | `StoreTally`             | `shared/components/store-tally.tsx`                                   | 완료 — `/about` 증거 섹션. 사진 재사용을 대체한 그래픽             |
| system-card              | (인라인)                 | `app/partnership/page.tsx`(요약 6개), `app/system/page.tsx`(심화)     | 두 곳 모두 구현 — 파트너십은 혜택 요약, 시스템은 운영 방법론       |
| news-item                | (인라인)                 | `app/news/page.tsx`                                                   | 완료 — 상세 페이지 없이 목록에서 전체 본문 렌더(A-3)               |
| faq-row                  | (인라인, `<details>`)    | `app/faq/page.tsx`                                                    | 완료 — 네이티브 아코디언(A-4)                                      |
| site-popup / rich-text   | `SitePopup`              | `shared/components/site-popup.tsx` + `hooks/use-site-popup.ts`        | 완료 — 세션당 1회 노출, `nav-scrim`·`useModalBehavior` 재사용(A-5) |
| contact-page             | (인라인)                 | `app/contact/page.tsx`                                                | 완료 — 정보형, 문의 폼 없음(파트너십으로 유도)                     |
| select-input             | (인라인)                 | `shared/components/partnership-inquiry-card.tsx`                      | 완료 — 네이티브 화살표 대신 커스텀 chevron                         |
| favicon                  | `Icon`                   | `app/icon.tsx`                                                        | 완료 — 타입 기반 마크(next/og 생성), 로고 에셋 오면 교체           |
| og-image                 | `OpengraphImage`         | `app/opengraph-image.tsx`                                             | 완료 — 검정 밴드 + stat, 사진 없이 타이포만                        |
| not-found                | `NotFound`               | `app/not-found.tsx`                                                   | 완료 — 히어로 리듬 + 홈/파트너십 링크                              |
| route-error              | `Error`                  | `app/error.tsx`                                                       | 완료 — 재시도 + Contact, 에러 원문 비노출                          |
| milestone-timeline       | `MilestoneTimeline`      | `app/about/_components/milestone-timeline.tsx`                        | 완료 — 연혁 레일. `/about` 전용이라 `_components`(CLAUDE.md §11)   |
| reveal                   | `Reveal`                 | `shared/components/reveal.tsx`                                        | 완료 — 페이드·좌우·사진 셔터, 1회 재생                             |
| photo-zoom               | (CSS 클래스)             | `app/globals.css`                                                     | 완료 — 사진 카드 호버 확대(부모에 `group` 필요)                    |

## 에셋 처리 이력

에셋은 고객사의 기존 벽돌곱창 공식 사이트에서 추출해 편집했다. 무엇을 왜 손봤는지
남긴다 — 원본 사이트가 개편되면 재추출이 필요하고, 그때 같은 판단을 반복하지 않기
위해서다.

| 결과물                                                  | 원본                                  | 편집                                                                                                                                                      |
| ------------------------------------------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `brand/byeokdol-gopchang-signboard.png` (856×263, 투명) | `img/main_visual.png` (871×328)       | 상단 한글 태그라인("매출로 말하는 곱창 브랜드")을 y=60에서 크롭하고 알파 바운딩 박스로 여백 트림                                                          |
| `photos/dish-hero.png` (646×963, 투명)                  | `img/sec01_food.png`                  | 무편집. **한글이 없고 배경이 투명해** 무채색 시스템에 그대로 얹힌다 — 현재 가장 좋은 에셋                                                                 |
| `photos/dish-01~03.jpg` (~320×290)                      | `img/sec06_02~04.png`                 | 바깥 흰 프레임 테두리를 상하좌우 6% 트림                                                                                                                  |
| `photos/store-01~04.jpg` (493×249)                      | `img/sec10/13,20,23,25.png` (493×364) | 좌상단에 후처리로 얹힌 **한글 매장명 배지**(`대전 시청점` 등)를 상단 115px 크롭으로 제거. 결과가 약 2:1 스트립이라 4:3 카드가 아니라 가로 스트립으로 쓴다 |

### 스톡 사진 출처 기록

고객사 사진으로 채울 수 없는 자리에 쓴 무료 이미지다. 전부 **CC0 1.0**이라
상업적 이용이 가능하고 출처 표기 의무가 없다(그래도 여기 남긴다 — 나중에
라이선스를 다시 확인할 수 있어야 한다). 검색은 Openverse를 썼다.
Unsplash·Pixabay는 자동 접근이 막혀 있어 쓰지 않았다.

| 파일                                | 원본 해상도 | 라이선스 | 출처                                                           |
| ----------------------------------- | ----------- | -------- | -------------------------------------------------------------- |
| `photos/stock/seoul-songpa.jpg`     | 5472×1986   | CC0 1.0  | Wikimedia Commons — Seoul Songpagu sunset                      |
| `photos/stock/ho-chi-minh-city.jpg` | 8000×3579   | CC0 1.0  | Wikimedia Commons — Ho Chi Minh City Skyline (curid=150700866) |
| `photos/stock/charcoal-embers.jpg`  | 6000×4000   | CC0 1.0  | Wikimedia Commons — Glowing Embers (Unsplash), Peter Forster   |

- **원본은 Wikimedia에서 받는다.** rawpixel은 Openverse가 주는 `editor_1024`
  렌더가 최대이고 원본(5472×3648)은 계정이 필요한데, 로그인은 에이전트가 해서는
  안 되는 행동이다. Wikimedia Commons는 계정 없이 원본을 주므로 화질이 문제가 되면
  Commons API로 다시 찾는다(`filetype:bitmap` + 라이선스가 CC0/PD인 것만).
- **저장 크기는 프레임에 맞춰 미리 자른다.** 숯불은 6000×4000 원본을 밴드 비율
  (≈2.7:1)로 선크롭해 2400×899로 저장했다 — `object-cover`가 어차피 버릴 픽셀을
  저장소에 두지 않는다. 최종 전송은 `next/image`가 다시 최적화한다.
- **저장 폭은 `프레임 CSS 폭 × 2`를 기준으로 잡는다.** `next/image`는 저장
  파일보다 크게 늘리지 않으므로 **저장 폭이 곧 레티나 전송 폭의 상한**이다.
  `/contact` 프레임은 1112px이라 레티나에 2224px이 필요하고, 서울 사진은
  2560px으로 저장했다(1.15배 여유). 반대로 원본 3531px을 그대로 두면 Next가
  `w=3840` 요청에 3531px을 그대로 응답해 **1.8MB를 보낸다** — 1112px 프레임에
  3.17배 밀도로 순수 낭비다.
- **저장 단계에서 압축을 아끼지 않는다. 이중 압축이 원인이 된다.**
  2026-09-08에 서울 사진을 2400px·JPEG q76(0.165 B/px)으로 저장했더니, Next가
  그것을 다시 WebP q75로 인코딩해 **두 번 열화된 이미지**가 나갔고 사용자가
  "화질이 별로"라고 지적했다. 마스터는 q92로 저장하고 전송 품질만 조절한다.

### 이미지 로딩 — blur 플레이스홀더

사진이 로딩되는 동안 **빈 상자가 아니라 흐린 미리보기**를 보여준다. 별도
스켈레톤 컴포넌트를 만들지 않았다 — 사진 자리에 필요한 건 "무언가 온다"는
신호가 아니라 **무엇이 오는지**이고, 그건 LQIP가 더 잘 한다.

- 16px 폭 WebP(항목당 500바이트 내외)를 `next/image`의 `blurDataURL`에 넘긴다.
  생성물은 `shared/constants/image-placeholders.ts`이고
  **`npm run generate:placeholders`로 만든다** — 직접 고치지 않는다.
- 호출부는 `blurProps(src)`를 펼쳐 쓴다:
  `<Image src={src} … {...blurProps(src)} />`. 정책상 제외된 자산은 빈 객체가
  돌아오므로 호출부에서 분기하지 않는다.
- **판단 기준은 "투명 배경인가"가 아니라 "blur가 이미지와 겹치는가"다.**
  `blurDataURL`은 컨테이너 전체에 `background-size: cover`로 깔린다. 컨테이너
  비율이 이미지 비율과 같고 패딩이 없으면 투명 컷아웃에도 쓴다(간판이 그
  경우다). 비율이 다르거나 패딩이 있으면 후광이 생기므로 쓰지 않고
  `NO_BLUR_PLACEHOLDER`에 이유를 적는다(요리 컷아웃이 그 경우다).
- 센서 둘이 지킨다: `image-placeholders.test.ts`가 생성물이 원본과 어긋나는
  것을(sha256 대조) 잡고, `e2e/image-loading.spec.ts`가 컴포넌트에서
  `blurProps`가 빠지는 것을 잡는다. 둘 다 고의로 어겨 실패하는 것을 확인했다.

### 이미지 화질의 남은 상한 (2026-09-08 실측)

레티나(DPR 2)에서 **실제 렌더 폭 × 2** 대비 전송 픽셀의 비율이다. 1.0 미만은
확대되고 있다는 뜻이다. `npm run audit:images`로 재현한다.

**컨테이너 폭으로 계산하면 틀린다.** `object-fit`이 박스를 채우는 배율이라
실제 렌더 폭은 컨테이너와 다르다 — `contain`은 레터박스가 생겨 더 작고,
`cover`는 잘려나가는 만큼 더 크다. 예를 들어 홈의 곱창 사진은 컨테이너가
508px이지만 세로에 맞춰 레터박스되어 실제로는 250px만 그려진다(그래서 1.29x로
충분하다). 반대로 매장 사진은 컨테이너 528px보다 크게 588px로 그려진 뒤 잘린다.

| 위치·자산                        | 렌더 폭 | 마스터 | 밀도      | 1.0x 기준 |
| -------------------------------- | ------- | ------ | --------- | --------- |
| `/contact` 서울 (`seoul-songpa`) | 1113    | 2560   | 1.15x     | 1280px    |
| `/system` 장작불 (`charcoal-…`)  | 1440    | 3000   | 1.04x     | 1500px    |
| `/` 곱창 (`dish-hero.png`)       | 333     | 646    | 0.97x     | 323px     |
| `/` 매장 4열 스트립              | 269     | 493    | 0.92x     | 246px     |
| `/brands` 요리 3장 (`dish-0*`)   | 185–190 | ~320   | 0.83–0.87 | 156–161px |
| **`/brands` 간판 (최악)**        | 670     | 856    | **0.64x** | 428px     |

**0.42x·0.67x 구간이 사라졌고 남은 최악은 간판 0.64x 하나다.** 두 번에 걸쳐
바꿨다.

1차 — 프레임 크기 조정:

- 홈 곱창 프레임을 **4:3 → 정사각**으로 세웠다. 4:3에서는 밀도가 1.29x로
  넉넉했지만 2:3 세로 원본이라 좌우가 절반 넘게 비었다. 정사각은 여백 31%,
  밀도 0.97x로 둘 사이의 타협점이다(4:5까지 세우면 0.77x로 떨어진다).
- `/about`·`/system`의 매장 사진을 큰 1장(588px, **0.42x**)에서 2×2 그리드(각
  258px, 0.96x)로 바꿨다.

2차 — 자산을 한 자리로 모으면서(위 "자산은 한 자리에서만 쓴다") 낮은 밀도로
쓰이던 자리 자체가 없어졌다:

- `/about`의 매장 2×2 → `StoreTally` 그래픽으로 교체. 사진 자리가 사라졌다.
- `/system`의 매장 2×2와 곱창(0.79x) → 레이아웃 변경으로 제거.
- `/brands`의 곱창(**0.67x**)과 매장 스트립 → 제거. 요리 3장을 그 오른쪽 열로
  올렸는데, 전체 폭으로 펼쳤더니 한 칸 245px에서 0.58x까지 떨어져서 다시 반쪽
  열(168px)로 되돌렸다. **자리를 옮길 때는 매번 `audit:images`를 다시 돌린다.**
- `/contact`의 간판(0.81x) → 제거.

**잘린 원본은 프레임 밖으로 이어지게 둔다.** `dish-hero.png`(646×963)는 파일
자체가 팬의 오른쪽·아래를 잘라낸 상태다. 가운데 정렬하면 잘린 단면이 여백 안에
떠서 "사진이 깨졌다"로 읽히므로, `object-bottom-right`로 단면을 프레임 끝에
붙여 프레임 밖으로 이어지는 것처럼 보이게 한다. 이때 **패딩은 지우지 않고
반대쪽으로 옮긴다** (`p-6` → `pt-12 pl-12`). 오른쪽·아래 패딩만 지우면
콘텐츠 박스가 커져 렌더 폭이 늘고 밀도가 떨어지는데(`/brands` 0.67x → 0.64x),
패딩을 옮기면 콘텐츠 박스 크기가 그대로라 밀도가 1:1로 보존된다.
**`object-cover`로 바꾸는 선택지는 버렸다** — 홈 기준 밀도가 0.60x까지 떨어진다.

호치민 사진은 208px 팝오버에서만 쓰여 밀도가 5배 이상이다(과다하지만 손해가
없어 그대로 둔다). 스크립트는 상호작용이 필요한 팝오버를 열지 않으므로 표에
나오지 않는다.

**고객사 자산은 재인코딩으로 못 고친다** — 없는 픽셀은 만들어지지 않는다.
그래서 최소한 **압축 손실을 더 얹지 않는** 조치만 했다(`quality={82}`).
고객사 고해상도 원본을 더 받을 수 없다는 것이 2026-09-08에 확정됐으므로,
**남은 유일한 수단은 표시 크기를 줄이는 것이다.**

남은 상한(간판 0.64x, `/brands` 곱창 0.67x, `/system` 곱창 0.79x, 요리 3장
0.83~0.87x)은 **더 줄이지 않기로 했다.** 이 자리들은 각 페이지의 주인공이라
여기서 더 줄이면 화질을 얻고 존재감을 잃는다. 원본 해상도가 올라오면 그때
프레임을 다시 키운다.

- **AI 업스케일링은 쓰지 않는다.** 실재하지 않는 디테일을 만들어 넣는 것이고,
  매장·음식 사진에서는 파트너 실사에서 드러날 위조가 된다
  (DESIGN.md 결정 로그 2026-09-07의 AI 생성 이미지 규칙과 같은 이유다).

- **전송 품질은 `quality` prop으로 올린다 — 기본값 75는 도시 사진에 부족하다.**
  Next 16은 `next.config.ts`의 `images.qualities` 화이트리스트에 없는 값을
  무시하므로 **두 곳을 같이 고쳐야 한다.** 현재 허용값은 `[75, 82]`이고
  `/contact` 사진만 `quality={82}`를 쓴다(레티나 전송 631KB). 1:1로 비교하면
  q82와 q88은 구분되지 않았다 — 그 위는 용량만 늘어난다.
- **내용을 바꿀 때 파일명도 바꾼다.** `next/image`의 최적화 캐시는
  `URL + w + q`로 키를 잡기 때문에, 같은 이름으로 파일만 교체하면 이미 캐시된
  폭에서 **옛 이미지가 계속 나온다**(dev·프로덕션 양쪽 다). `.next/` 삭제는
  CLAUDE.md §4 DENY라 지울 수도 없다. 그래서 2026-09-08 교체 때
  `seoul-skyline.jpg` → `seoul-songpa.jpg`, `charcoal.jpg` →
  `charcoal-embers.jpg`로 **이름을 함께 바꿨다.** 이름이 내용과 맞아떨어지는
  부수 효과도 있다(더 이상 스카이라인이 아니고, 숯이 아니라 embers다).
- **서울 사진은 송파구를 고른 것이 의도다.** 본사 소재지가 송파구이므로
  (`COMPANY.addressEn`) 캡션 "the district our head office works from"이 사실이
  된다. 후보 중 야경 스카이라인이 더 예뻤지만 Commons `NoFoP-South Korea` 경고가
  붙어 있고 크롭 후 롯데월드타워가 프레임을 채워 부수적 복제로 보기 어려웠다 —
  위 "스톡 사진 사용 규칙"의 마지막 두 항목이 그 판단에서 나왔다.
  5472×1986 원본을 16:9로 가로 중앙 크롭해 2400×1350으로 저장했다.
- 배치와 금지 자리는 위 "스톡 사진 사용 규칙"에, 코드상 출처는
  `shared/constants/assets.ts`의 `STOCK`에 있고 `assets.test.ts`가 누락을 막는다.

### 사진 속 한글은 위반이 아니다

영어 전용 규칙은 **우리가 쓰는 텍스트**에 적용된다. 사진에 담긴 간판·메뉴판·포스터의
한글은 실제 매장의 물리적 현실이므로 지우지 않는다. 한국 브랜드라는 진정성이 해외
파트너에게는 오히려 근거가 된다(bhc global도 한국 매장 사진을 그대로 쓴다).

구분 기준은 **누가 얹었는가**다.

- 건물·간판·메뉴판의 한글 → 현실. 그대로 둔다.
- 이미지 위에 후처리로 올린 한글 라벨·태그라인·설명 블록 → 우리(또는 이전 제작자)의
  콘텐츠. 제거 대상.

### 아직 부족한 것

- **고해상도 히어로 사진이 없다.** 최대 493×364(매장), 646×963(음식)이라 풀블리드
  히어로로는 부족하다. 현재는 매장 사진을 4열 스트립으로, 음식 사진을 카드 안에
  `object-contain`으로 배치해 회피하고 있다.
- **로고 벡터 원본이 없다.** 사이트의 `logo.png`는 49×61px로 워드마크에 쓸 수 없다.
  간판 이미지는 확보했지만 이는 브랜드 자산이고, 회사(Double N Corporation)
  워드마크는 여전히 타입 기반이다.
- 손님 얼굴이 크게 담긴 사진(`banner_01` 등)은 사용하지 않았다. 블러·눈가림 처리가
  있으나 국내 랜딩 페이지와 글로벌 기업 사이트는 노출 범위가 다르므로, 필요해지면
  고객사 판단을 받는다.

## 토큰 규칙 센서 (기계로 검사 가능한 것들)

디자인 규칙을 "지켜주세요"로 남기지 않는다. 아래는 **UI 변경 후 실행하는 센서**다.
결과가 비어 있어야 통과다. 프로젝트가 커지면 이 grep들을 ESLint 규칙이나 CI 스텝으로
승격시킨다.

```bash
# 1) 하드코딩된 hex 색상 — @theme 밖에서는 나오면 안 됨
#    brand-colors.ts는 유일한 예외다: next/og(satori)가 CSS 변수를 못 읽어
#    파비콘·OG 이미지에는 리터럴 값이 필요하다. 예외를 파일 하나로 가둔다.
grep -rnE '#[0-9a-fA-F]{3,8}\b' src/ --include='*.tsx' --include='*.ts' \
  | grep -v '/shared/ui/' \
  | grep -v 'constants/brand-colors.ts' \
  | grep -vE 'manifest\.ts|themeColor|fill=|stroke='

# 2) 임의값 유틸리티 — 토큰을 우회한 매직 넘버
grep -rnoE '\b(rounded|bg|text|border|p|m|gap|w|h|size)[a-z]*-\[[^]]*\]' src/ --include='*.tsx' \
  | grep -v '/shared/ui/' \
  | grep -vE '\[(var\(|min\(|max\(|calc\(|color-mix\()' \
  | grep -vE '\[[0-9.]+(vh|vw|dvh|svh)\]'

# 3) next/image 대신 원본 img 태그
grep -rn '<img' src/ --include='*.tsx'

# 4) CSS에 직접 선언된 @font-face (next/font를 써야 함)
grep -rn '@font-face' src/
```

**제외 규칙의 근거** (오탐이 많은 센서는 결국 무시되므로 처음부터 좁게 잡는다):

| 제외 대상                                 | 이유                                                       |
| ----------------------------------------- | ---------------------------------------------------------- |
| `/shared/ui/`                             | shadcn이 생성한 프리미티브 — 임의값이 원래 들어 있음       |
| `manifest.ts`, `themeColor`               | PWA/뷰포트 메타데이터는 CSS 변수를 쓸 수 없어 raw hex 필수 |
| `fill=`, `stroke=`                        | 인라인 SVG 아이콘                                          |
| `[var(…)]`, `[min/max/calc/color-mix(…)]` | 토큰을 참조하는 정당한 임의값                              |
| `[90vh]` 등 뷰포트 단위                   | spacing 스케일로 표현 불가능한 값                          |

**프로젝트별 허용 예외**를 아래에 적는다. 서드파티 브랜드 색처럼 우리 토큰으로 바꿀 수
**없는** 것만 예외이고, "귀찮아서"는 예외가 아니다.

```
- [예: bg-[#FEE500] — 카카오 브랜드 가이드가 지정한 색이라 토큰화 불가]
```

예외가 아닌데 결과가 나오면 토큰으로 바꾼다. 정말 새 값이 필요한 경우라면
**컴포넌트를 먼저 고치지 말고 이 파일의 프론트매터에 토큰을 먼저 추가**하고,
`@theme`에 반영한 뒤 그 유틸리티를 쓴다.

> **주의**: 이 센서는 자주 "DESIGN.md에 이미 정의된 토큰인데 컴포넌트에 숫자로 다시 적은"
> 케이스를 잡는다 (예: 프론트매터에 `badge: 11px`가 있는데 컴포넌트에 `text-[11px]`).
> 이건 토큰이 없는 게 아니라 **매핑이 안 된 것**이므로, 토큰을 추가하지 말고
> `@theme`/타이포 프리셋 컴포넌트로 연결한다.

## 반응형 브레이크포인트

Tailwind 기본 브레이크포인트(`sm` 640px / `md` 768px / `lg` 1024px / `xl`
1280px)를 그대로 쓰고, 모바일 값을 기본으로 둔 뒤 아래부터 확장한다.

| 구간                  | 레이아웃                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 기본 (모바일, <640px) | 단일 컬럼. 히어로 `display-lg`(32px), 파트너십 폼 카드 풀폭, 카드 1열. 네비는 햄버거이며 `lg:` 미만 전 구간에서 유지된다 |
| `sm:` (640px~)        | 히어로 `display-xl`(36px), 카드 2열                                                                                      |
| `md:` (768px~)        | 통계 밴드 4개 가로 배치, 4:3 이미지 + 텍스트 2단 (네비는 아직 햄버거)                                                    |
| `lg:` (1024px~)       | 네비 인라인 + CTA pill 노출, 히어로 `display-xxl`(52px), 브랜드 카드 3열, 컨테이너 max-width 고정, 섹션 여백 확장        |

터치 타깃은 원본의 pill 버튼 높이 규율을 따른다. 원본이 모바일 웹까지 포함한
마케팅 웹 분석이라 별도 축소가 필요 없다 — 다만 데스크톱에서 pill CTA가 과하게
넓어지지 않도록 최대 폭을 제한한다.

## 컴포넌트 우선순위

이 사이트의 핵심 전환은 **해외 마스터 프랜차이즈 파트너의 문의**다. 그 경로에
직접 놓인 것부터 만든다.

1. `partnership-inquiry-card` — 히어로에 얹히는 문의 카드. Uber의 ride-request
   폼 카드를 계승한 이 사이트의 시그니처이자 유일한 전환 지점
2. `stat-band` — 검정 밴드에 실적 수치(27 stores / 0% closure / ₩6B). ember로
   숫자를 강조한다. 파트너 설득의 핵심 근거
3. `brand-card` — 4:3 사진 + 브랜드명 + 한 줄 설명. BYEOKDOL GOPCHANG이 첫 카드
4. `system-card` — 운영 시스템(교육·SV·매출관리·메뉴개발·상생·인테리어)과 AI
   상권분석. "아무 데나 안 낸다"를 시스템으로 증명하는 자리
5. `market-map` — 진출 현황·계획. 현 단계는 Korea 27 / Vietnam "Now expanding"
6. `nav-bar` + `footer` — footer는 검정 밴드로 마감(원본 밴드 리듬 계승),
   영문 법인 정보 표기
7. `news-item` — 소식. 콘텐츠가 확보되면 추가

## 디자인 결정 로그

토큰/컴포넌트를 바꿀 때마다 **날짜와 이유**를 남긴다. 값만 바뀌고 이유가 없으면
다음 사람(또는 다음 세션의 에이전트)이 같은 논쟁을 반복한다.

- **[2026-09-08]** 모바일 메뉴를 **헤더 아래 아코디언에서 오른쪽 드로어 +
  스크림으로** 바꿨다. 사용자 표현이 정확했다 — "메뉴가 열렸다"가 아니라
  "내용이 위에 추가된 것 같다". 아코디언은 본문을 밀지도 덮지도 않아서
  **층이 생기지 않는다.** 덮었다는 사실을 말해주는 것이 스크림이다.
  - **스크림을 까는 순간 모달이 된다.** Esc·포커스 진입/복귀·Tab 가두기·
    스크롤 잠금·데스크톱 복귀 다섯 개가 한 묶음으로 따라온다. 마우스로만
    확인하면 다섯 개 다 없어도 멀쩡해 보인다.
  - **드로어 폭은 288px로 두고 스크림을 100px쯤 남겼다.** 전체 폭을 덮으면
    드로어가 아니라 페이지다. 링크가 4개뿐이라 더 넓힐 이유도 없다.
  - **닫기 버튼을 드로어 안 상단에 두고 그 줄 높이를 헤더와 맞췄다.**
    햄버거가 있던 자리에 ✕가 그대로 와서 열고 닫을 때 버튼이 튀지 않는다.
    대신 `aria-expanded`는 드로어를 소유한 햄버거에 남는다.
  - **`translateX`를 쓴다** — 리빌의 "translateY만" 규칙은 읽는 도중의
    움직임에 대한 것이고, 드로어는 어디서 들어오는지가 곧 설명이다.
  - **CTA를 목록 끝이 아니라 바닥에 고정했다**(사용자 지적). 링크가 4개뿐이라
    목록에 붙이면 pill 아래로 빈 공간이 크게 남아 떠 보인다. 바닥에 붙이면
    "머리 / 목록 / 행동"으로 읽히고, 목록이 스크롤될 만큼 길어져도 CTA는
    남는다.
- **[2026-09-08]** 두 세션 동안 "알려진 공백"에만 적혀 있던 **대비 미달과
  pill 패딩 드리프트를 고치고, 둘 다 센서로 내렸다.**
  - **`mute`를 `#afafaf` → `#6b6b6b`로.** 흰 배경 2.19:1은 AA(4.5:1)의 절반이고
    eyebrow가 12px 대문자라 대형 예외도 못 받았다. 값을 고를 때 "얼마나 어둡게"를
    취향으로 정하지 않았다 — 이 사이트가 쓰는 밝은 배경 셋 전부에서 4.5:1을
    넘기는 **가장 밝은 회색**이라는 기준으로 계산했다(최저 4.63:1). 더 어둡히면
    `body`와 구분이 사라지므로, 센서가 그 위계까지 검사한다.
  - **`ember`를 표면별로 쪼갰다** (`ember` / `ember-deep`). 하나의 값이 밝은
    표면과 검정 밴드를 동시에 만족시킬 수 없다는 것이 계산으로 나왔다.
    `link` / `link-on-dark`와 같은 형태라 새 개념을 만든 것은 아니다.
  - **pill CTA 클래스 복사본 10개를 `pillButton()` 하나로.** 세로 패딩은
    코드를 스펙(12px)에 맞췄고, 가로 패딩은 **스펙을 코드에 맞췄다**(12px →
    24px). 어느 쪽이 진실인지는 규칙이 아니라 근거로 갈랐다 — 14px는 `spacing`
    스케일에 없는 값이었고, 가로 12px는 어떤 버튼도 쓴 적이 없었다.
  - **햄버거 토글도 같은 박스에 넣었다**(42px → 46×46 정원). `lg:hidden`이라
    데스크톱 뷰포트에서는 어떤 검사에도 안 잡혀 있었다 — 모바일 전용 요소는
    모바일 뷰포트로 재지 않으면 영원히 센서 밖이다.
  - **높이를 맞추고 나서도 보기 싫었다.** 텍스트 글리프 `☰`가 폰트가 그리는
    대로 작게 나와 46px 원 안에서 아이콘만 쪼그라들어 보였다. 치수는 맞는데
    비율이 틀린 종류라 높이 검사로는 안 잡힌다 → 20×20 SVG로 바꾸고,
    **아이콘이 버튼 폭의 40% 이상인지**를 재는 검사를 따로 뒀다.
  - **테두리를 네 변형 모두에 넣었다.** 2차 CTA에만 테두리가 있으면 그것만 2px
    높다. 색은 각 변형이 직접 지정한다 — BASE에 `border-transparent`를 두고
    덮어쓰면 승자가 클래스 순서가 아니라 Tailwind의 CSS 생성 순서로 정해진다.
  - 센서 3개를 추가했고 전부 **고의로 어겨 실패하는 것을 확인**했다:
    `src/app/contrast.test.ts`(토큰 값 + `text-ember` 사용 표면),
    `e2e/contrast.spec.ts`(렌더된 7개 페이지의 실제 대비),
    `e2e/pill-button.spec.ts`(렌더된 CTA 높이).
  - **렌더 대비를 잴 때 `getComputedStyle().color`를 정규식으로 파싱하지 말 것.**
    Tailwind v4의 `text-white/70`은 `color-mix(in oklab, …)`이라 계산값이
    `oklab(0.999994 … / 0.7)`로 나온다. 숫자만 뽑으면 전혀 다른 값이 되어
    전 페이지가 오탐으로 걸린다(처음 이렇게 재서 130건이 나왔다). 캔버스에
    1px을 칠해 sRGB로 되읽는다.

- **[2026-09-07]** CC0 스톡 사진 3장을 도입하고 **사용 규칙과 텍스처 밴드
  규칙을 함께 만들었다** → 고객사 고해상도 사진이 없는 상태가 길어져, 주장을
  하지 않는 자리만 무료 이미지로 메우기로 했다. 결정한 것들:
  - **CC0/퍼블릭 도메인만.** 출처 표기 의무가 있는 라이선스는 기업 사이트 하단에
    크레딧 줄을 강제해서 채택하지 않았다. Unsplash는 봇 차단 페이지를 띄우고
    Pixabay는 403이라 **Openverse**(CC 이미지 통합 검색, 키 불필요, 라이선스
    필터 가능)를 썼다.
  - **`STOCK`을 `ASSETS`에서 분리했다.** 섞이면 다음 사람이 어느 쪽이 고객사
    실사진인지 알 수 없고, 그 혼동이 곧 "남의 매장 사진을 우리 실적 자리에
    놓는" 사고로 이어진다.
  - **숯불 텍스처를 `StatBand`에 깔 수 없다는 것을 실측으로 확인했다.**
    잉걸불 사진의 밝은 화소와 `ember`(#d6431b)가 사실상 같은 색이라 불투명도
    0.10에서도 대비가 1.76:1이다(4.5:1 필요). 불투명도를 낮춰 해결되는 문제가
    아니라서, 규칙을 "낮춰라"가 아니라 **"ember 밴드에는 깔지 않는다"**로 쓰고
    텍스트 영역을 마스크로 완전히 비우는 방식(`.texture-fade-right`)을 택했다.
    `e2e/stock-imagery.spec.ts`가 이 규칙 셋을 전부 검사한다.
- **[2026-09-07]** `body-md-strong`/`body-sm-strong`을 `@theme`에 매핑하고
  **토큰 센서(`src/app/globals.test.ts`)를 추가했다.** 이 파일은 두 토큰을
  500 weight로 정의하고 컴포넌트도 `text-body-md-strong`을 CTA·네비·강조
  라벨에 써 왔는데, `globals.css`의 `@theme`에 선언이 없어 Tailwind가 그
  유틸리티를 만들지 않았다 — 사이트의 **모든 버튼이 16px/400**으로 렌더됐다
  (헤더 CTA 실측). 존재하지 않는 Tailwind 클래스는 에러가 아니라 무시되므로
  lint·typecheck·build가 전부 통과한다.
  - 센서는 세 방향을 본다: ① 코드가 쓰는 `text-*`가 전부 `--text-*`/`--color-*`
    또는 Tailwind 기본 유틸리티로 해석되는가 ② 이 파일의 타이포 토큰이 전부
    `@theme`에 매핑됐는가(값이 같은 다른 토큰으로 대체된 경우는 통과 —
    원본의 `button-md`는 `body-md-strong`과 16px/500/20px로 동일하다)
    ③ 매핑된 값이 이 파일과 일치하는가. 세 가지 모두 버그를 주입해 실제로
    실패하는 것을 확인했다.
  - **부작용을 하나 고쳤다.** 올바른 행간(20px)이 적용되자 pill 높이가
    줄어, 헤더 CTA가 44px → 40px가 됐다. 원인은 코드가 `py-2.5`(10px)를
    쓰고 있었기 때문인데, 이 파일의 `button-primary` 스펙은
    `{spacing.md}`(12px)이고 12+20+12 = **44px**가 원래 의도한 값이다.
    스펙대로 `py-3`으로 고쳐 44px를 회복했다. 히어로 CTA(50px)와 폼 제출
    버튼(48px)은 44px 이상이라 손대지 않았다 — 이들이 쓰는 `py-3.5`(14px)도
    스펙(12px)과 다르지만, 줄이면 1차 CTA가 작아지는 디자인 판단이라
    요청 범위 밖으로 뒀다 (아래 "알려진 공백").
- **[2026-09-07]** `/about`·`/system`·`/contact`의 시각 밀도를 올렸다. 이 세
  페이지에는 이미지가 **0장**이었다. 에셋 실측치가 이 작업의 형태를 결정했다:

  | 에셋          | 원본 크기  | 쓸 수 있는 최대 표시폭 |
  | ------------- | ---------- | ---------------------- |
  | `store-01~04` | 493×249    | 약 540px (16:9 프레임) |
  | `dish-01~03`  | 약 320×290 | 약 180px (썸네일 전용) |
  | `dish-hero`   | 646×963    | 약 440px (4:5 프레임)  |
  | `signboard`   | 856×263    | 약 850px               |

  즉 **큰 사진이 물리적으로 불가능하다.** 그래서 사진은 적정 크기로만 쓰고
  빈 곳은 그래픽으로 채웠다:
  - `/about` 연혁을 평평한 4열 목록에서 **레일+노드 타임라인**으로 바꿨다
    (`MilestoneTimeline`). 노드 모양이 done/current/planned를 가르는데,
    2027년 신규 브랜드를 완료 단계와 같은 모양으로 그리면 예정이 확정으로
    읽히기 때문이다 (CLAUDE.md §7).
  - `/system` 입지 선정의 판단 기준 3개가 **산문 안에 묻혀 있던 것**을 번호
    매긴 목록으로 꺼냈다. 내용은 그대로이고 읽는 순서만 보이게 했다.
  - `dish-hero`는 2:3 세로 원본이라 4:3 가로 프레임에서 좌우가 절반 이상
    비었다. Photography Geometry의 **4:5 세로 프레임**으로 바꿔 업스케일 없이
    프레임을 채우게 했다.
  - 모바일 타임라인 레일은 **노드 사이만** 잇는다. 래퍼에 세로선 하나를
    붙였더니 마지막 노드보다 188px 더 내려가 "아직 더 있다"로 읽혔다
    (브라우저에서 실측해 발견).

- **[2026-09-07]** **AI 생성 사진은 매장·음식·인물에 쓰지 않기로 했다** → 이
  사이트는 "27개점 폐업률 0%"를 근거로 마스터 파트너를 모집한다. 실제 매장·음식
  으로 보이는 생성 이미지는 그 근거를 위조하는 것에 가깝고, 파트너 실사에서
  드러나면 잃는 것이 사이트 하나가 아니다. 추상 텍스처(숯불·연기 같은 비구상
  배경)는 별개 사안이지만, 이 시스템은 그림자 없는 플랫 디자인이라 밴드에 사진
  텍스처를 깔면 규율이 깨진다 — 도입하려면 이 파일에 토큰/규칙을 먼저 추가한다.
- **[2026-09-07]** 확장 지도(`WorldMap`)를 추가했다 → 시각적으로 빈약하다는
  피드백에서 출발했고, 이 사이트에서 사진 없이 화면을 채울 수 있는 유일한
  근거가 "어디서 출발해 어디로 가는가"였다(고해상도 사진은 여전히 없다 —
  "알려진 공백" 참고). 결정한 것들:
  - **지오 데이터는 실측을 쓴다.** 처음엔 해안선을 손으로 그렸는데, 기업
    신뢰를 파는 사이트에서 어긋난 대륙 윤곽은 그 자체가 손해라 Natural Earth
    110m(`world-atlas`)로 교체했다. 다만 **런타임 의존성으로 두지 않았다** —
    `scripts/generate-world-dots.mjs`가 devDependency로 좌표를 뽑아 커밋하므로
    브라우저 번들과 앱 빌드에는 지오 라이브러리가 들어가지 않는다.
    지도 라이브러리(`react-simple-maps` 등)를 쓰면 상호작용을 위해 클라이언트
    컴포넌트가 되는데, 이 지도는 줌·팬·툴팁이 없어 서버에서 그리는 편이 낫다.
  - **중앙 경선을 160°E로 옮겼다.** 그리니치 기준 지도에서는 서울→아메리카
    호가 날짜변경선(지도 이음매)을 넘어 두 조각으로 끊긴다. 이음매를 대서양
    (20°W)에 두면 육지를 자르지 않고 한국이 화면 중앙부에 온다 —
    `world-geo.test.ts`가 이음매가 바다에 있는지 검사한다.
  - **호는 항상 위로 볼록하게** 그린다. 법선 부호를 잘못 고르면 서쪽으로
    뻗는 호만 아래로 처지는데, 눈으로는 "왠지 이상하다" 수준으로만 보여
    놓치기 쉽다. 테스트로 내렸다.
  - **도트 격자 3°, 1,659점.** 홈 HTML이 raw 259KB / gzip 36KB가 됐다.
    반복적인 마크업이라 gzip이 잘 먹어 그대로 뒀다. 더 촘촘하게(2°) 가려면
    도트를 `<circle>` 나열이 아니라 land path + dot pattern 마스크로 바꿔야 한다.
  - **지도 라벨은 국가명으로 통일했다.** 처음에 본사 마커를 "Seoul"로 달았는데
    베트남 마커는 국가명이라 층위가 어긋났다("왜 South Korea가 아니고 Seoul이냐"는
    지적을 받았다). 도시 정보는 범례("headquartered in Seoul")로 내렸다.

- **[2026-09-03]** 베이스로 **Uber**를 채택했다 → 스타일이 아니라 전환 메커니즘이
  같기 때문이다. ① 다중 이해관계자(소비자·가맹주·해외 마스터 파트너)를 한 사이트에서
  상대하는 오퍼레이션 기업 구조 ② 히어로의 ride-request 폼 카드 = 파트너십 문의 카드
  ③ 무채색 베이스가 음식·매장 사진에 색을 전부 양보. Starbucks(웜 크림 + 4단계 그린)는 F&B라는
  결은 맞지만 원문이 주문·로열티 플로우용 소비자 브랜드 사이트라 장르가 어긋나고,
  그린+크림이 카페를 연상시키는 것도 한우곱창과 충돌해 제외했다.
- **[2026-09-03]** 원본의 "제3의 색 없음" 원칙을 깨고 `ember`(#d6431b) 1개를
  추가했다 → 무채색만으로는 F&B에서 식욕이 죽는다. 다만 **CTA에는 쓰지 않는다** —
  검정/흰색 pill의 CTA 위계가 이 시스템의 뼈대이기 때문. 강조 수치·배지·활성
  상태로 용도를 한정했다.
- **[2026-09-03]** 브랜드 영문 표기를 **BYEOKDOL GOPCHANG**(전면 음차)로 확정 →
  로고·URL·타이틀·본문이 모두 여기 연결되므로 이 파일을 단일 소스로 둔다.
- **[2026-09-03]** 폰트를 **Inter**로 정했다 → `UberMove`는 독점 폰트이고, 원본
  문서가 권장한 대체안이다. 영어 전용 사이트라 한글 폰트 부담이 없다.
- **[2026-09-03]** `stat-band` 숫자에 **count-up 애니메이션**(`CountUp`,
  `shared/components/count-up.tsx`)을 추가했다 → 사업계획서의 시장 통계
  차트(TAM/SAM/SOM, KPI 목표치 등)는 별개 SaaS 사업 신청 내용이라 옮기지
  않기로 했고(§7), 대신 이미 사이트에 있는 숫자(27/13/2021)만 스크롤
  진입 시 0에서 올라가는 정도로 "있어 보이게" 만들기로 범위를 좁혔다.
  **"0%"(폐업률)는 애니메이션하지 않는다** — 목표값이 0이라 카운트업이
  시각적으로 의미가 없고, 그걸 위해 가짜 시작값(예: 100→0)을 지어내면
  없는 데이터를 만드는 셈이라 하지 않았다. `prefers-reduced-motion`이면
  애니메이션을 끈다. 새 차트 라이브러리는 추가하지 않았다 — 이 시스템은
  그림자 없는 플랫 디자인이라 축·그리드라인이 있는 일반 차트는 톤이
  깨질 수 있어, 필요해지면 커스텀 SVG로 최소한만 만들기로 한다.
- **[2026-09-04]** 위 결정을 **연도(2021)까지 확장**하고, 판단을 데이터로
  내렸다 → 연도를 0부터 세면 중간에 `528`, `1901`, `2017` 같은 **존재하지
  않는 창립연도**가 실제로 화면에 뜬다(라이브에 그 상태로 나갔다). "0%"를
  뺐던 것과 정확히 같은 문제 — 카운트업은 중간값을 그대로 그리므로
  **"쌓이는 수량"에만 켠다.** `KEY_STATS`에 `countUp?: boolean`을 두고
  **opt-in**으로 바꿨다(기본값 꺼짐이 안전한 쪽 — 새 stat이 추가돼도 거짓
  중간값이 나올 수 없다). 규칙은 두 겹의 센서가 지킨다:
  `constants/company.test.ts`(연도형·0 값에 `countUp`이 켜져 있으면 실패)와
  `e2e/motion.spec.ts`(MutationObserver로 중간 프레임을 전부 기록해 검사).
  둘 다 고의로 되돌려 실패하는 것을 확인했다.

- **[2026-09-03]** `/contact`를 **정보형 페이지**로 만들고 일반 문의 폼을
  넣지 않았다 → 이 사이트의 폼은 `PartnershipInquiryCard` 하나이고, 마켓
  선택 없는 폼을 하나 더 두면 제출 경로(Supabase 테이블 / 이메일 폴백)와
  유입이 둘로 갈라져 1차 목표인 파트너 문의가 희석된다(CLAUDE.md §7).
  Contact는 "어디로 가야 하는지"만 안내하고 파트너십으로 보낸다. 연락처
  값은 전부 `COMPANY` 상수를 참조해 푸터/About과 어긋나지 않게 했다.
- **[2026-09-03]** News를 **내비게이션에서 제거**했다 → 페이지가 없어 헤더·
  푸터 링크가 모든 페이지에서 404였다. 없는 뉴스를 지어내는 대신 링크를
  내리고, `NAV_ITEMS`/CTA가 가리키는 경로에 `page.tsx`가 실제로 있는지
  검사하는 센서(`src/shared/constants/routes.test.ts`)를 추가했다 —
  lint/typecheck/build 어느 것도 이 404를 잡지 못했기 때문이다.

- **[2026-09-03]** Target market 드롭다운을 **모집 중 시장 + 광역 지역**
  2단 `optgroup`으로 넓혔다 → 선택지가 Vietnam/Other 둘뿐이라 파트너가
  자기 시장을 고를 수 없었다. 지역 목록은 `TARGET_REGIONS`(company.ts)에
  두고 진출 현황인 `MARKETS`와 분리했다 — 목록에 있다고 진출 확정이 아니다.
  **한국은 넣지 않는다**(반복해서 나오는 질문이라 여기 남긴다): 본사가 직접
  운영하는 본진이라 마스터 프랜차이즈로 넘기는 영역이 아니고, `MARKETS`에서
  status가 `operating`인 것과 같은 이유다.

- **[2026-09-03]** 인라인 네비 브레이크포인트를 `md:`(768px)에서
  **`lg:`(1024px)로 올렸다** → 768px에서 워드마크 183px + 네비 420px +
  CTA pill 111px = 714px가 컨테이너 내부 폭 713px를 넘겨, 네비와 CTA 사이
  간격이 0px가 됐다(브라우저 실측). 링크 간격(`gap-7`)을 줄이면 맞출 수는
  있지만 nav-link 리듬이 깨지고 768~880px 구간에서만 답답한 상태가 남는다.
  라벨이 긴 기업 사이트("Global partnership" 하나가 124px)에서는 햄버거
  구간을 넓히는 쪽이 맞다고 판단했다. 햄버거 메뉴는 이미 구현·검증돼 있어
  새로 만든 것은 없다.

- **[2026-09-03]** 파비콘과 OG 이미지를 **`next/og`로 생성한 타입 기반
  에셋**으로 만들었다 → 로고 벡터가 없어(아래 "알려진 공백") 이미지 파일을
  만들 수 없는데, 파비콘은 `create-next-app` 기본 Next 로고가 그대로 라이브에
  나가 있었고 OG 태그는 아예 없어 링크 미리보기가 빈 박스였다. 헤더 워드마크와
  같은 원칙(타입으로 대체)을 적용해 파비콘은 검정 바탕 흰 "NN", OG는 검정 밴드
  위 타이포그래피 + stat(폐업률 0%만 ember)로 구성했다. **로고 에셋을 받으면
  두 파일을 지우고 이미지로 교체한다.** satori는 `globals.css`의 CSS 변수를
  읽지 못해 리터럴 hex가 필요하므로, 값을
  `shared/constants/brand-colors.ts` 한 곳에 가두고 위 "토큰 규칙 센서" #1의
  예외 경로에 등록했다.

- **[2026-09-03]** 스크롤 리빌(`Reveal`)과 사진 호버 확대를 넣었다 →
  정적인 화면이 밋밋하다는 피드백. **애니메이션 라이브러리는 추가하지
  않았다** — 필요한 것이 `opacity`와 `translateY` 두 속성뿐이라 CSS
  transition + IntersectionObserver로 충분하고, 의존성 추가는 승인이 필요한
  행동이다(CLAUDE.md §4). 토큰과 규칙은 위 "Motion" 참고.
  - **실패 모드가 "안 예쁘다"가 아니라 "콘텐츠가 영영 안 보인다"**라는 점이
    이 패턴의 핵심 위험이다. 실제로 E2E가 한 가지를 잡아냈다:
    IntersectionObserver는 교차 비율이 0에서 0으로 유지되면 콜백을 주지 않아,
    뷰포트 아래 블록을 **한 프레임에 지나쳐 위로 보내면**(앵커 진입, 스크롤
    위치 복원, 빠른 플릭) 그 블록이 `opacity: 0`으로 영구히 남았다. 스크롤
    폴백을 붙여 해결했고 `e2e/motion.spec.ts`가 이 경로를 고정한다.

## 알려진 공백

아직 정해지지 않은 것을 명시적으로 남겨둔다. 목록에 없으면 에이전트는 정해진 줄
알고 임의로 만들어낸다.

- [x] ~~폼 검증 실패 표현~~ — `partnership-inquiry-card`에 구현 완료
      (아래 "파트너십 문의 폼" 참고).
- [ ] **고해상도 사진이 부족하다.** 실측치는 매장 493×249, 음식 약 320×290,
      `dish-hero` 646×963, 간판 856×263이다. 매장 사진은 약 540px, 음식 썸네일은
      약 180px가 업스케일 없이 쓸 수 있는 한계라 **풀블리드 히어로도 큰 음식
      사진도 불가능하다.** 현재는 사진을 적정 크기로만 쓰고 빈 곳을 그래픽
      (타임라인 레일, 번호 목록, 도트 지도)으로 채우고 있다. 고객사에 고해상도
      원본을 요청했고, 받으면 히어로·에디토리얼 프레임을 함께 키운다.
      **AI 생성 사진으로 대체하지 않는다** — 위 결정 로그 참고. 주장을 하지 않는
      자리(도시 풍경·추상 텍스처)는 CC0 스톡으로 메웠다("스톡 사진 사용 규칙").
- [ ] **로고가 없다.** Double N Corporation 워드마크와 BYEOKDOL GOPCHANG 로고의
      영문 벡터 버전이 필요하다. 현재는 타입 기반 워드마크(회사)와 크롭한 간판
      사진(브랜드)으로 대체하고, **파비콘(`app/icon.tsx`)과 OG 이미지
      (`app/opengraph-image.tsx`)도 같은 이유로 타입 기반 생성물**이다.
      에셋을 받으면 세 곳을 함께 교체한다.
- [ ] 신규 브랜드(상표 11건 중 벽돌곱창 외)의 공개 가능 여부와 이름 — 확보되면
      `brand-card`가 2개 이상이 되어 "멀티 브랜드 그룹" 서사가 가능해진다.
- [ ] 지도의 모바일 라벨 — `sm:` 미만에서는 국가 라벨이 서로 겹쳐 숨기고
      있다(시장 카드가 같은 정보를 텍스트로 담는다). 라벨이 더 늘어나면
      좁은 화면 전략을 다시 정해야 한다.
- [ ] 다크 모드 — 원본 Uber 시스템에 검정 밴드는 있지만 다크 모드 팔레트는 별개다.
      기업 사이트에 다크 모드가 필요한지부터 판단해야 한다.
- [x] ~~pill 버튼 세로 패딩이 스펙과 다르다~~ — **2026-09-08 해소.** 클래스
      문자열 10개 복사본을 `src/shared/ui/pill-button.ts` 하나로 합치고
      세로 패딩을 스펙(`{spacing.md}` 12px)으로 통일했다. 렌더 높이는 46px
      (12+20+12 콘텐츠 + hairline 1px×2)로 WCAG 2.2 터치 타깃을 넘긴다.
      **가로 패딩은 반대로 문서를 고쳤다** — 스펙의 12px는 어떤 버튼도 쓴 적이
      없고 모든 CTA가 24px(`{spacing.2xl}`)를 썼다. `e2e/pill-button.spec.ts`가
      실측하고, 검정 밴드용 흰 pill을 `button-on-dark`로 명시했다.
- [x] ~~`mute`(#afafaf) 대비 미달~~ — **2026-09-08 해소.** `#6b6b6b`로 내렸다.
      흰 배경 2.19:1 → **5.33:1**, `canvas-soft` 1.91 → 4.63, `canvas-softer`
      1.98 → 4.80. 밝은 배경 셋 전부에서 AA를 넘기는 **가장 밝은 회색**이라,
      "가장 밝은 텍스트 역할"이라는 정의를 유지하면서 읽히게 된다
      (`body` #5e5e5e보다는 여전히 밝다 — 센서가 그 위계도 검사한다).
- [x] ~~`ember`의 대비 검증~~ — **2026-09-08 실측 완료, 토큰을 쪼갰다.**
      #d6431b는 흰 배경 4.49:1 / `ember-soft` 3.97:1로 작은 텍스트에서 AA에
      못 미쳤다(폼 에러 메시지가 여기 걸려 있었다). 검정 밴드에서는 4.68:1로
      통과하므로 **하나의 값으로 양쪽을 만족시킬 수 없어** `ember-deep`
      (#c43b16)을 추가했다. 위 "Accent (ember)" 절 참고.
- [ ] **`partnership_inquiries` 테이블이 없다.** Supabase 프로젝트 생성 후
      마이그레이션이 필요하다(CLAUDE.md "권한 경계" — 마이그레이션은 사람만
      실행). 현재는 폼이 이메일 폴백으로 우아하게 성능저하한다.
- [x] ~~About 페이지가 없다~~ — `/about` 구현 완료. 히어로 → StatBand 재사용
      → 철학 3개 → 연혁 4단계 → 회사 정보(검정 밴드, CTA) 순. 사업계획서의
      AI 상권분석 SaaS 내용은 별개 사업이라 옮기지 않았다.
- [x] ~~Brands 페이지가 없다~~ — `/brands` 구현 완료. 히어로(텍스트만) →
      간판(signboard, 검정 밴드 단독 노출) → 메뉴(dish-hero + dish-01~03 갤러리)
      → 인테리어(store 스트립 재사용) → 마감(검정 밴드, CTA) 순. 브랜드가
      아직 1개뿐이라 `brand-card`는 별도 컴포넌트로 승격하지 않았다.
- [x] ~~System 페이지가 없다~~ — `/system` 구현 완료. 히어로 → 입지 선정
      원칙 → 트레이닝/슈퍼바이징(2열) → 메뉴/상생(2열) → 마감(검정 밴드,
      CTA) 순. Partnership의 "What partners get"(혜택 요약)과 겹치지 않게
      "회사가 실제로 어떻게 운영하는지"를 더 깊게 썼다. 사업계획서의 AI
      상권분석 SaaS 피칭 내용은 옮기지 않고, 그 밑바탕인 수작업 입지 선정
      노하우만 AI/SaaS 언급 없이 반영했다.
- [x] ~~Contact 페이지가 없다~~ — `/contact` 구현 완료(정보형). 히어로 →
      문의 경로 3개(마스터 프랜차이즈 / 일반·프레스 / 전화) → 본사 정보 →
      마감(검정 밴드, CTA). **문의 폼은 두지 않았다** — 아래 결정 로그 참고.
- [x] ~~News 페이지가 없다~~ — `/news` 구현 완료(2026-09-10, A-3). 관리자
      (double-n-admin)가 발행한 공지를 최신순으로 보여준다. 상세 페이지는
      없다(SQL에 `slug`를 넣지 않았다) — 목록 페이지가 각 공지의 전체
      본문까지 `.rich-text`로 렌더한다. `NAV_ITEMS`에 되살렸다.
- [x] ~~FAQ 페이지가 없다~~ — `/faq` 구현 완료(2026-09-10, A-4). `faq-row`
      스펙대로 네이티브 `<details>`/`<summary>` 아코디언. `NAV_ITEMS` 6번째
      항목으로 넣었다 — 두 줄로 접힐 거라는 우려와 달리 1024px에서 실측한
      결과 한 줄을 유지했다(간격 29px, `e2e/navigation.spec.ts`가 감시).
- [x] ~~팝업 모달이 없다~~ — `SitePopup` 구현 완료(2026-09-10, A-5). 위
      "Site popup" 스펙대로 `nav-scrim` 재사용 + `useModalBehavior` 공유.
- [x] ~~`/privacy`가 코드에 고정돼 있다~~ — DB 기반 전환 완료(2026-09-10,
      A-8). 관리자가 발행한 버전이 있으면 그 본문을, 없으면 기존 고정
      문안으로 폴백한다.

## 챗봇 (2026-09-14)

사용자 합의: 우측 하단 원형 채팅 버튼 → 영어 인사말·추천 질문으로 시작한다.
방문자가 다른 외국어를 쓰면 그 언어로 답한다. 한국어 질문에는 답하지 않고 영어 안내만
보낸다(2026-10-06). 이 예외는 챗봇 응답에 적용하며
사이트 본문과 고정 UI는 영어로 유지한다. 언어 선택 화면은 두지 않는다.

채팅창은 배경을 가리지 않는 비모달 패널이다. 기존 검정·흰색·회색 토큰,
본문 타이포, pill 전송 버튼을 쓴다. 폭은 최대 420px, 높이는 최대 660px이고
작은 화면에서는 뷰포트 및 safe area 안에 들어간다. 헤더·입력 영역은 고정하고
대화 영역만 스크롤한다. 초기 포커스는 닫기 버튼이 받으며 모바일 키보드를 강제로 열지 않는다.

페이지 이동·새로고침 후에도 같은 탭에서 대화와 열림 상태를 유지한다.
닫기 버튼이나 패널 안에서 누른 Escape만 창을 닫고, New chat은 대화만 초기화한다.
배경 클릭·본문 링크 이동으로 창을 닫지 않으며 배경 스크롤과 Tab 이동도 허용한다.
초기 모달의 backdrop·포커스 가두기·스크롤 잠금은 사용자 피드백으로 제거했다.
패널과 launcher는 기존 팝업·메뉴보다 낮은 z-index를 쓴다.

답변은 HTML을 해석하지 않는 일반 텍스트다. 실제 검색 문서에 해당하는 공개 페이지를
Related pages로 연결한다. 대기·재시도·새 대화·담당자 문의 경로를 제공한다.
데스크톱·모바일 Playwright와 390×844 화면에서 시각 검증했다.
