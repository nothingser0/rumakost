---
sources:
  - docs/design/inspiration/01-dashboard-flat.png
  - docs/design/inspiration/02-dashboard-perspective.png
  - docs/design/inspiration/03-mobile-view.png
  - docs/design/inspiration/04-typography-sheet.png
  - docs/design/inspiration/05-logo-style.png
---

# Design System & Token Specifications: Rumakost

## 0. Provenance & Evidence Log

### Evidence & Inference Log
- ✅ **VERIFIED (Observed)**: Top Navigation Bar dengan floating pill tabs ber-state hitam solid Pure Black (`#000000`), soft canvas grey (`#F4F5F7`), white cards ber-radius 24px, dan circular profile cluster diamati langsung pada `01-dashboard-flat.png`.
- ✅ **VERIFIED (Observed)**: Semi-circular tachometer radial gauges (25 ticks), orange hero featured property card (`#FF8A24` - `#F97316`), vertical rounded pill bar chart dengan arsiran diagonal, widget building condition progress bars, dan message list diamati langsung pada `01-dashboard-flat.png`.
- ✅ **VERIFIED (Observed)**: Mobile responsive behavior dengan topbar collapse, horizontal swipeable cards, dan full-width hero card diamati langsung pada `03-mobile-view.png`.
- ✅ **VERIFIED (Observed)**: Font Poppins (32px Heading, 24px Subheading, 16px Body) dengan whitespace lapang diamati langsung pada `04-typography-sheet.png`.
- ✅ **VERIFIED (Observed)**: Logo mark geometris dan wordmark berbobot Medium dengan kerning elegan diamati langsung pada `05-logo-style.png`.
- 🔶 **INFERRED**: Hybrid Pure 4-Color Status Palette (`#C2410C` / `#FFF7ED` & `#334155` / `#F1F5F9` & `#B91C1C` / `#FEF2F2` soft tint untuk badge status — termasuk status di atas foto `.badge-sm.badge-on-photo` — agar tidak bersaing dengan CTA solid `CMP-01`; serta solid `#000000`/`#FFFFFF` pada `badge-dark`, `#FFFFFF`/`#000000` pada `badge-overlay` untuk tag media foto non-status, dan solid `#B91C1C`/`#000000`/`#C2410C` pada `.badge-counter`) memenuhi WCAG AA >= 4.5:1 tanpa warna hijau/kuning/biru di luar palet merek.
- 🔶 **INFERRED**: Skala z-index bertingkat (Base 0 hingga Toast 60) diturunkan untuk menjamin keterpisahan modal dialog dan popover dropdown.

---

## 1. Color Palette & WCAG AA Contrast Matrix

| Color Token Name | Hex Code | Background Sample | Contrast Ratio | Conformance Role Target |
|:---|:---:|:---:|:---:|:---|
| Primary Text Body | `#000000` | `#FFFFFF` (Surface) | 21.0:1 | Primary Body Text (>= 7.0:1) |
| Heading Display Dark | `#000000` | `#F4F5F7` (Canvas) | 19.3:1 | Primary Heading Text (>= 7.0:1) |
| Secondary Text Muted | `#475569` | `#FFFFFF` (Surface) | 7.58:1 | Secondary Label (`6.95:1` di `#F4F5F7`, >= 4.5:1) |
| Placeholder Field Text | `#64748B` | `#FFFFFF` (Surface) | 4.76:1 | Input Placeholder (>= 4.5:1) |
| Brand CTA & Solid Pill Bg | `#FFFFFF` | `#F97316` (Brand) | 2.80:1 *(Brand Exception)* | Primary CTA, Solid Brand Badge, Hero Stage & Circle Arrow (hover `#EA580C` `3.56:1`; pengecualian identitas merek Estify disetujui 2026-11-29) |
| Brand Status Badge Label | `#C2410C` | `#FFF7ED` (Pill Bg) | 4.88:1 | Positive, Active & Locked Status (>= 4.5:1) |
| Neutral Status Badge Label | `#334155` | `#F1F5F9` (Pill Bg) | 9.45:1 | Queue, Draft & Standard Process (>= 4.5:1) |
| Pure Black Dark / Counter Label | `#FFFFFF` | `#000000` (Solid Bg) | 21.0:1 | Occupied, Counter & High Priority (>= 7.0:1) |
| Solid Urgent / Error Counter | `#FFFFFF` | `#B91C1C` (Solid Pill) | 6.47:1 | Urgent Numeric Counter Badge (>= 4.5:1) |
| Error Status & Input Label | `#B91C1C` | `#FEF2F2` (Tint Bg) | 5.91:1 | Overdue Badge & Input Error Message (>= 4.5:1) |
| Control Indicator (Checkbox/Radio) | `#64748B` | `#FFFFFF` (Surface) | 4.76:1 | UI Control Indicator & Switch Track (>= 3.0:1; seluruh komponen 100% borderless sesuai §7.3–§7.4B) |

---

## 2. Layout Shell Architecture Token

```css
:root {
  /* Layout Shell Architecture Token — Locked to Estify Benchmark (01-dashboard-flat.png) */
  --layout-shell: top-nav;
  --topbar-height: 80px;
  --max-content-width: 1440px;
  --shell-padding-block-desktop: 1.25rem;  /* 20px — atas & bawah .portal-main & .top-nav wajib sama */
  --shell-padding-inline-desktop: 2rem;    /* 32px — kiri & kanan .portal-main & .top-nav wajib sama */
  --shell-padding-block-mobile: 1rem;      /* 16px — atas & bawah <= 640px wajib sama */
  --shell-padding-inline-mobile: 1rem;     /* 16px — kiri & kanan <= 640px wajib sama */
}
```

> **Kontrak Padding Simetris Portal (LOCKED 2026-12-01):** Padding kontainer utama (`.portal-main`) wajib **simetris atas = bawah** dan **simetris kiri = kanan**, serta selaras dengan gutter `.top-nav` (Desktop: `.portal-main` `padding: 1.25rem 2rem` & `.top-nav` `padding: 1.25rem 2rem 0`; Mobile `<= 640px`: `.portal-main` `padding: 1rem` & `.top-nav` `padding: 1rem 1rem 0`).

---

## 3. Typography

```css
:root {
  --font-family-sans: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-family-mono: 'JetBrains Mono', monospace;

  /* Font Sizes from Poppins Spec (04-typography-sheet.png) */
  --font-size-display: 2rem;       /* 32px - Heading */
  --font-size-title: 1.5rem;       /* 24px - Subheading */
  --font-size-subtitle: 1.125rem;  /* 18px - Card Header */
  --font-size-body: 1rem;          /* 16px - Body Text */
  --font-size-body-sm: 0.875rem;   /* 14px - Compact Body */
  --font-size-caption: 0.75rem;    /* 12px - Caption / Table Header */

  /* Line Heights */
  --line-height-tight: 1.25;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.625;

  /* Font Weights */
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

> **Kontrak Hierarki Tipografi Portal 4-Tingkat (LOCKED 2026-12-01):**
> 1. **Hero Nominal (`.invoice-hero-amount`)**: `32px` (`--font-size-h1`) • `700` (Bold).
> 2. **Judul Kartu & Angka Metrik (`.card-title` `16px`, `.kpi-gauge-title` `14px`, `.kpi-gauge-val`, `.card-bento-val`, `.table-amount-cell`, `.table-inline-metric strong`, `.billing-account-number`, `.card-kv-row.is-total`)**: `600` (SemiBold, kecuali baris total `700`).
> 3. **Isi Baris Utama (`.card-kv-row:not(.is-total) .card-kv-val`, `.table-primary-cell`, `.notice-card-title`, `.ticket-assignee-name`, `.proof-summary-label`)**: `500` (Medium).
> 4. **Subjudul, Label Kiri & Catatan (`.card-subtitle`, `.card-kv-label`, `.table-sub-cell`)**: `400` (Regular).
> - **Kontrol Search & Toolbar Tabel (`CMP-12`)**: Di desktop (`>= 769px`), input pencarian `.table-search-wrap .pill-input-box.is-search` seragam `40px` sejajar pil filter `.btn-group` (`40px`), dan padding `.table-toolbar.is-stacked` seragam simetris atas-bawah `1rem 1.5rem` (`gap: 0.75rem`, kiri-kanan `24px` selaras `.card-header`).

---

## 4. Spacing, Radii & Motion Timing Scale

Skala kelipatan 4px baku untuk menjaga konsistensi vertikal dan horizontal:

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px - Standard Estify Card Padding */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px - Topbar Height */

  /* Estify Signature Radii */
  --radius-card: 1.5rem;    /* 24px - Generous Card Corners */
  --radius-inner: 1rem;     /* 16px - Inset Elements */
  --radius-pill: 9999px;    /* Full Pill Buttons & Nav Tabs */

  /* Motion & Interaction Timing Tokens */
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 350ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
```

---

## 5. Layering & z-index Scale

```css
:root {
  --z-index-base: 0;
  --z-index-surface: 1;
  --z-index-sticky: 10;
  --z-index-header: 20;
  --z-index-sidebar: 30;
  --z-index-backdrop: 40;
  --z-index-modal: 50;
  --z-index-popover: 55;
  --z-index-toast: 60;
}
```

---

## 6. Anti-Slop Design Defenses

1. **Zero Emoticons**: Dilarang menggunakan karakter unicode emoji (`🏠`, `💰`, `⚠️`, `✅`) pada antarmuka produksi. Seluruh icon menggunakan semantic Lucide SVG (`stroke-width: 1.75` untuk `20–32px`, `2.0` untuk `12–16px`).
2. **Zero Glassmorphism & 100% Borderless**: Dilarang menggunakan efek kartu/popover/komponen tembus pandang (`backdrop-blur`) maupun garis border CSS pada komponen UI (pengecualian tunggal: backdrop overlay layar `.modal-backdrop` di `§7.7`). Seluruh kartu standar memakai solid opaque white `#FFFFFF` (`border: none`) datar langsung di atas kanvas **Clean Flat `#F4F5F7`** (`--color-canvas`, `background-image: none`, selaras benchmark `01-dashboard-flat.png` tanpa pola latar titik-titik berulang maupun bias gradien global pada portal/dashboard; gradien latar halaman tipis hanya diizinkan pada shell Auth terpusat `body[data-auth-portal]` untuk `SCR-002`–`SCR-005`).
3. **Restrained Shadows & Zero Hover Shadow**: Seluruh komponen dan kartu standar (`CMP-01` s/d `CMP-27`) menggunakan permukaan datar **tanpa drop shadow kartu dan tanpa penambahan `box-shadow` pada `:hover`** (*Zero Hover Shadow*). Bayangan dibatasi ketat hanya untuk:
   - Pemisahan elemen putih datar di atas permukaan putih/berwarna (`.btn-secondary`, `.input-pill`, `.action-circle-btn`, `.kivo-copy-btn`, `.badge-on-photo`, `.hero-orange-white-sheet`, `.room-tile-thumb`): `0 1px 3px rgba(0, 0, 0, 0.06)`–`0 2px 6px rgba(0, 0, 0, 0.06)` (tetap `border: none` tanpa garis inset).
   - Lapisan mengambang / *floating overlays* (`.select-popover`, `.popover-menu`, modal, toast): `0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.03)` (`--shadow-dropdown`).
   - Garis pemisah hairline internal memakai `box-shadow: inset ...` tanpa properti CSS `border`.
4. **Authentic Domain Values**: Seluruh data dan label antarmuka menggunakan data riil operasional kos Indonesia (e.g. `Kamar Deluxe A-101`, `Token PLN Prabayar`, `Sewa Pro-Rata`, `Deposit Garansi`).
5. **Tactile Micro-Interactions (Zero Hover Translate & Zero Hover Shadow)**: Feedback `:hover` pada kartu dan kontrol interaktif wajib dinyatakan secara seragam melalui **pergeseran tint permukaan (*flat surface tint shift*)** dan penguatan indikator aksi internal (`Zero Hover Translate`, tanpa `translateY` dan tanpa hover `box-shadow`). Tombol taktil menyusut halus saat ditekan (`active:scale-[0.98] duration-150`), dan fokus keyboard `:focus-visible` memakai `outline-offset: 2px` (`#EA580C` untuk aksi umum, `#B91C1C` untuk `Destructive / Void`).
6. **White-on-Orange Brand Consistency (Pengecualian Resmi WCAG Brand)**: Seluruh CTA primary (`.btn-primary`), tombol aksi/arrow oranye di dalam kartu (`.circle-arrow-btn.arrow-orange`), pill sorotan oranye (`.card-bento-pill.is-brand`, `.badge-brand.is-solid`), ikon brand, dan kartu hero oranye (`CMP-21`, `CMP-17 3A`) konsisten memakai **teks & ikon `#FFFFFF` di atas Brand Orange `#F97316`** (hover `#EA580C`, active `#C2410C`), selaras logo RumaKost dan benchmark Estify. Penggunaan `#FFFFFF` di atas `#F97316` (`2.80:1`, hover `#EA580C` `3.56:1`) tercatat sebagai **pengecualian brand resmi yang disetujui pengguna (2026-11-29)** agar oranye tetap cerah dan tidak berubah menjadi cokelat tua; sementara teks label/badge rutin tetap wajib `>= 4.5:1`.
7. **Disiplin Gradient 3-Layer (Anti-Overuse)**: Gradient ekspresif dibatasi ketat hanya untuk panggung **Tier 3 Hero** (`CMP-11 Sec 5` & `CMP-17 Sec 3A`), **Tier 2 Room Status Tile** (`CMP-11 Sec 4`), pengisi grafik/meter murni, banner (`CMP-11 Sec 8`, `CMP-16 Sec 2`), serta **maksimal 1 strip *whisper* sorotan fokus tunggal** per kartu putih Tier 1. Elemen kontrol atomik (`CMP-01`–`CMP-09`), formulir (`CMP-10`), baris berulang (`.checklist-row`, `.card-bento-tile.is-warm`), baris/footer tabel akuntansi (`CMP-12`), modal/dialog (`CMP-13`/`14`/`19`), toast (`CMP-15`), dropzone, RBAC (`CMP-18`), audit (`CMP-20`), dan strip error (`CMP-16 Sec 4`) wajib memakai permukaan **tint solid datar**.

---

## 7. Master Component Visual Specifications & Anatomy (Anti-Guessing Contract)

Setiap komponen yang diimplementasikan pada `docs/design/components/index.html` dan screen prototype wajib mematuhi standar struktur dan class berikut:

### 7.1 Layout Shell & Top-Navigation Bar (`.top-nav`)
- **Struktur & Padding Simetris**: Shell sticky ber-gutter simetris (`padding: 1.25rem 2rem 0` desktop, `1rem 1rem 0` mobile; berpasangan dengan `.portal-main` `padding: 1.25rem 2rem` desktop dan `padding: 1rem` mobile sehingga **padding atas = bawah** dan **kiri = kanan**) membingkai **Floating White Pill Navbar** (`.top-nav-inner` `height: 68px` desktop / `60px` mobile, `max-width: 1440px`, `background: var(--color-surface)` `#FFFFFF`, `border-radius: 9999px`, `box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04)`, 100% `border: none`). Penutup scroll atas (`.top-nav::before`) membungkus dari tepi atas hingga garis tengah radius pill (`calc(1.25rem + 34px)` desktop / `calc(1rem + 30px)` mobile) dengan `#F4F5F7` pada portal agar konten yang digulir tetap tertutup di atas pill tanpa potongan persegi di lengkungan bawahnya. *(Landing Page `SCR-001` memakai **Floating White Pill** `max-width: 1120px` yang sama dengan penutup atas `#FFFBF7` adaptif saat digulir via `.top-nav.is-scrolled::before`.)*
- **Brand**: Logo RumaKost di kiri (`height: 38px` desktop / `32px` mobile).
- **Nav Pills (`.nav-pill`)**: Pil navigasi di dalam trek kapsul `#F4F5F7` (`border-radius: 9999px`, padding `0.25rem`). State aktif berwujud pil hitam solid Pure Black (`#000000`) dengan teks putih; state inaktif teks `#475569` dengan hover `#E2E8F0`.
- **Cluster Aksi & Profil**: Tombol lingkaran 44px (`.action-circle-btn`, latar `#F4F5F7` di dalam pill putih) dengan badge notifikasi `--color-error` & cincin `#FFFFFF`, serta `.user-profile-pill` (`#F4F5F7`, avatar foto + nama + role).

### 7.2 Button & Action System (`.btn`) — [LOCKED 2026-11-26]
- **Bentuk & Gaya (Terkunci)**: Seluruh varian wajib **borderless & flat solid** ber-radius penuh (`9999px`), target sentuh minimum `44px` (`btn-sm` visual `36px` dengan pseudo hit-area `44px`), dan transisi `active:scale-[0.98] duration-150`.
- **Primary Button (`.btn-primary`)**: `min-height: 44px`, padding `0.625rem 1.25rem`, `background: #F97316` (hover `#EA580C`, active `#C2410C` — pengecualian resmi WCAG brand disetujui pengguna 2026-11-29), `color: #FFFFFF`, `border-radius: 9999px`.
- **Secondary / Solid Dark / Ghost / Destructive**: `.btn-secondary` (`#FFFFFF` + shadow lembut), `.btn-solid-dark` (`#000000`, hover `#262626`), `.btn-ghost` (transparan, teks `#475569`), `.btn-destructive` (`#FEF2F2`, teks `#B91C1C`).
- **Focus Ring (`:focus-visible`, WCAG 2.2 AA >= 3.0:1)**: `outline-offset: 2px`; aksi umum `#EA580C` (`--color-brand-hover`, 3.4:1–3.56:1), sedangkan `Destructive / Void` menggunakan `#B91C1C` (`--color-error`, 6.18:1–6.47:1).
- **Button Loading State**: Spinner berputar debounced berpasangan dengan teks saat submit form; State Matrix (`Default`, `Hover`, `Pressed`, `Focus Ring`, `Disabled`) terverifikasi di showcase.

### 7.3 Form Input & Data Entry System (Borderless) — [LOCKED 2026-11-27]
- **Input & Select (`.input-pill`, `.pill-input-box`, `.textarea-rounded`, `.number-stepper`, `.compact-file-upload`, `.dropzone-card`)**: Wajib **borderless (`border: none`)** dengan elevasi lembut `box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06)` dan permukaan aktif **putih `#FFFFFF`** baik di atas kanvas `#F4F5F7` (hover `#F8FAFC`) maupun di atas permukaan/kartu putih `#FFFFFF` (termasuk `.form-surface-white` & `.card-auth`, hover abu-abu `#F4F5F7` selaras `CMP-02`) agar abu-abu `#F1F5F9` murni khusus status `Disabled`, tinggi minimum `44px` (touch target; `.input-pill-sm` `36px`/`13px` di desktop otomatis membesar menjadi `44px`/`16px` pada perangkat sentuh primer `hover: none` & `pointer: coarse` atau viewport `<= 768px`), skala font selaras `CMP-01` & label (`14px` / `0.875rem` Default desktop, `16px` / `1rem` Large `.input-pill-lg` serta otomatis `16px` untuk seluruh input & textarea pada perangkat sentuh primer / mobile `<= 768px` anti-zoom iOS Safari), `border-radius: 12px` (pengecualian `9999px` pill khusus search input `.is-search` dan `24px` untuk `.dropzone-card`), serta focus ring `:focus-visible` `2px solid #EA580C` (`#B91C1C` pada error) dengan `outline-offset: 2px`.
- **CurrencyInput**: Input numerik IDR wajib menggunakan `inputmode="numeric"`.
- **Pesan Validasi Error**: Berukuran 13px (`font-size: 0.8125rem`) dengan ikon `14px` dan rasio kontras merah minimal 4.5:1 (`color: #B91C1C`).

### 7.3B Select & PopoverMenu System (`CMP-04` — Borderless) — [LOCKED 2026-11-27]
- **Zero Raw Native Select**: Seluruh pemilihan dropdown dan menu aksi wajib memakai kontainer kustom **100% borderless (`border: none`)** dalam tiga varian: Form Select (`.select-trigger`, radius `12px`, tinggi `44px`, `14px` desktop / `16px` mobile-touch selaras `CMP-02`), Filter Pill Select (`.select-trigger.is-pill`, radius `9999px`, tinggi visual `38px` dengan pseudo hit-area `44px`, varian `#FFFFFF` di kanvas dan `.is-subtle` `#F4F5F7` di dalam kartu putih), serta Action PopoverMenu (`role="menu"` dipicu `.action-circle-btn` `44px` atau `.btn-secondary`).
- **Floating Popover (`.select-popover`, `.popover-menu`)**: Permukaan `#FFFFFF`, `border: none`, `border-radius: 16px` (`--radius-inner`), `box-shadow: var(--shadow-dropdown)`, adaptif terhadap tepi viewport (flip vertikal `is-open-up` & flip horizontal `is-flip-right` / `is-flip-left`).
- **Option & Menu Rows (`.select-option`, `.popover-menu-item`)**: Target sentuh `min-height: 44px`, ukuran font `14px` (`0.875rem`), status terpilih netral `#F4F5F7` + checkmark `#C2410C` (sub-teks `#475569` >= 4.5:1 WCAG AA), aksi destruktif `#B91C1C` pada `#FEF2F2`, serta navigasi keyboard WAI-ARIA penuh (`Arrow`, `Home`/`End`, `Enter`/`Space`, `Escape`, `Tab`, `focusout`, dan typeahead).

### 7.4 Status Badges & Avatars
- **Badges (`.badge` — `CMP-05` [LOCKED 2026-11-28], Hybrid Pure 4-Color & 100% Borderless)**: Pil oval `border: none` mengikuti palet ketat 4 warna (Oranye, Putih, Hitam, Merah): status daftar/tabel memakai tint lembut agar tidak bersaing dengan tombol aksi `CMP-01` — `.badge-brand` (`#FFF7ED` / `#C2410C`, `4.88:1`), `.badge-neutral` (`#F1F5F9` / `#334155`, `9.45:1`), dan `.badge-error` / `.badge-destructive` (`#FEF2F2` / `#B91C1C`, `5.91:1`); sedangkan varian **Solid Pure 4-Color** (`.badge-brand.is-solid` `#F97316`/`#FFFFFF` *White-on-Orange* pengecualian brand resmi 2026-11-29 khusus sorotan pil bento `SCR-006`, `.badge-white` / `.badge-neutral.is-solid` `#FFFFFF`/`#000000` `21.0:1`, `.badge-dark` `#000000`/`#FFFFFF` `21.0:1`, `.badge-error.is-solid` `#B91C1C`/`#FFFFFF` `6.47:1`), `.badge-overlay`, serta `.badge-counter` solid (`#B91C1C`, `#000000`, `#C2410C`) tampil tegas. `.badge-overlay` serta status unit di atas foto memakai varian semantik compact (`.badge-sm.badge-on-photo` / `.property-media-badge`) dengan shadow elevasi tipis seragam (`0 1px 3px rgba(0, 0, 0, 0.08)`). Mendukung `.badge-trend`, `.badge-dismissible` (ikon SVG `X`), serta hit-area `44px` (`::after`) dan `:focus-visible` (`2px solid #EA580C` / `#B91C1C` dan `#FFFFFF` di dalam `.badge-dark`).
- **Avatars (`.avatar` — `CMP-09` [LOCKED 2026-11-27], 100% Borderless & Pure 4-Color)**: Lingkaran 1:1 sempurna dalam skala `sm` (`32px`), `md` (`40px`), dan `lg` (`52px`), `border: none`, fallback inisial WCAG AA (`.avatar-initials-dark` `#000000`/`#FFFFFF` `21.0:1`, `.avatar-initials-brand` `#FFF7ED`/`#C2410C` `4.88:1`, `.avatar-initials-neutral` `#F1F5F9`/`#334155` `9.45:1`), tumpukan `.avatar-group` & counter `.avatar-counter` (`+N` `tabular-nums`, zero `translateY`), serta dot kehadiran `.avatar-status` (`is-online` `#EA580C` `3.56:1`, `is-away` `#64748B` `4.76:1`, `role="status"`) dengan ring cutout `box-shadow: 0 0 0 2px #FFFFFF`.

### 7.4B Boolean Controls System (`CMP-06` — Flat Borderless) — [LOCKED 2026-11-27]
- **100% Flat Borderless & Zero Hover Translate**: Seluruh kontrol boolean (`.custom-checkbox`, `.custom-radio`, `.btn-group.is-radio-pills`, `.choice-list`/`.choice-card`, `.toggle-switch`, `.settings-group`/`.settings-row`) menggunakan `border: none` tanpa drop shadow kartu maupun `translateY`, target sentuh minimum `44px` (termasuk `.toggle-slider::after` `44px` untuk sakelar standalone), serta cincin fokus `:focus-visible` tunggal (`#EA580C` normal, `#B91C1C` error, `outline-offset: 2px`).
- **Kontras & State Terkunci**: Aksen aktif/terpilih `#EA580C` (`3.56:1`, hover `#C2410C`) dengan indikator `#FFFFFF` solid; batas checkbox/radio idle `#64748B` (`4.76:1`), track switch OFF `#7E8B9D` (`3.16:1`–`3.46:1`), state terkunci `disabled:checked` radio/switch netral `#94A3B8` (tanpa penumpukan opacity pada switch).
- **Choice Card & Grouped Settings Panel**: `.choice-card` (duotone wireframe `.choice-visual` `68×48px` desktop / `52×38px` mobile) dan `.settings-group`/`.settings-row` menggunakan permukaan `#F8FAFC`, hover `#F1F5F9`, pilihan aktif `#FFF7ED`, divider hairline `inset 0 1px 0 #E2E8F0`, judul `14px` SemiBold, serta sub-teks `#475569` (`6.92:1`–`7.24:1` WCAG AA).

### 7.4C Loading Spinner System (`CMP-07` — Borderless) — [LOCKED 2026-11-27]
- **100% Borderless Sweep & Ukuran Atomik**: `.spinner` memakai pure CSS `conic-gradient` + `radial-gradient` cap + `mask` (`border: none`), rotasi `600ms linear infinite`, fallback lembut `spinnerPulse` (`1.8s ease-in-out infinite`) saat `@media (prefers-reduced-motion: reduce)`, serta 4 ukuran (`sm` `16px`, `md` `24px`, `lg` `32px`, `xl` `48px`).
- **Warna WCAG 2.2 AA & Integrasi UI**: Varian `brand` (`#EA580C` `3.56:1`), `white` (`#FFFFFF`), `neutral` (`#64748B` `4.76:1`), dan `dark` (`#000000`). Tombol loading (`.btn.is-loading`) memakai `cursor: wait`, guard anti-submit ganda, `aria-busy="true"`, dan spinner `aria-hidden="true"`; kontainer `.card-loading-state` memakai latar `#F8FAFC` flat borderless dengan teks `#475569` (`7.24:1`).

### 7.4D Semantic Iconography System (`CMP-08` — Borderless) — [LOCKED 2026-11-27]
- **Skala, Stroke & Aksesibilitas Lucide SVG**: Zero unicode emoji; skala baku `12px` (`xs`), `16px` (`sm`), `20px` (`md`), `24px` (`lg`), dan `32px` (`xl`) dengan `stroke-width: 2.0` (`12–16px`) dan `1.75` (`20–32px`), warna muted minimal `#64748B` (`4.55:1` di `#F8FAFC`), serta `aria-hidden="true"` pada SVG dekoratif.
- **Icon Box Pure 4-Color & Borderless**: `.icon-box` (`sm 36px`, `md 44px`, `lg 52px`) memakai `border: none` (`brand` `#FFF7ED`/`#C2410C` `4.88:1`, `neutral` `#F1F5F9`/`#334155` `9.45:1`, `error` `#FEF2F2`/`#B91C1C` `5.91:1`, `dark` `#000000`/`#FFFFFF` `21.0:1`), serta `.icon-count-badge` tanpa CSS border (`box-shadow: 0 0 0 1.5px #FFFFFF`).

### 7.4E FormField Wrapper & Validation System (`CMP-10` — Borderless) — [LOCKED 2026-11-27]
- **Anatomi & Aksesibilitas WAI-ARIA**: `.input-wrapper` menggabungkan Label (`14px` SemiBold `#334155`, tanda wajib `.required` `#C2410C` `5.18:1` / `4.75:1` `aria-hidden="true"`, penanda `.input-optional` `#475569`), kontrol `CMP-02/03/04/06` (`aria-required="true"` pada custom combobox/datepicker), pesan error (`13px` / `0.8125rem` `#B91C1C`, ikon SVG `14px` `stroke-width="2"`, `role="alert"` pada error dinamis yang disisipkan sebelum `.input-hint` & diprioritaskan paling depan di `aria-describedby`), serta Hint (`12px` `#475569` `7.58:1` pada permukaan putih / `6.95:1` pada kanvas `#F4F5F7`; inline `<code>` mengikuti font `Poppins`).
- **Kanvas Ganda, Read-Only vs Disabled & Layout Horizontal**: Input aktif selalu putih `#FFFFFF` (`box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06)`, borderless) baik di atas permukaan `#FFFFFF` (termasuk `.form-surface-white` & `.card-auth`, hover `#F4F5F7` selaras `CMP-02`) maupun di atas kanvas `#F4F5F7` (hover `#F8FAFC`). State `.is-readonly` **100% borderless** memakai `#F8FAFC` + elevasi lembut (`#FFFFFF` di kanvas `#F4F5F7`) + `.input-readonly-tag` yang tetap bisa diseleksi & disalin dengan focus ring oranye `#EA580C` selaras `CMP-02`, berbeda tegas dari `:disabled` (`.is-disabled` `#F1F5F9` pada putih / `#E2E8F0` pada kanvas, `pointer-events: none` pada input inner & `cursor: not-allowed` agar non-klikabel total). Layout pengaturan mendukung `.form-section-list` + `.form-field-row` (`1fr : 1.35fr` dengan separator hairline `inset 0 1px 0 #E2E8F0`, menumpuk `<= 768px`).
- **Siklus Validasi & SubmitButton Rule**: Tombol simpan formulir reguler tidak pernah dinonaktifkan saat pristine (`CMP-14` konfirmasi destruktif menjadi pengecualian resmi yang disetujui pengguna di `§7.7`); mendukung validasi `blur` (nilai salah format/tersentuh), pemulihan langsung (`input`/`change`), banner `.form-error-summary`, pembersihan status lengkap pada `reset`, fokus otomatis ke kolom invalid pertama + error toast persisten, dan debounce spinner `.btn.is-loading`.

### 7.5 Cards & Surfaces System (Hierarki 3-Tier Surface)
- **Tier 1 — Card Standar Putih Datar (`.card-base`, `CMP-11` [LOCKED 2026-11-28])**: Seluruh kartu analitik, daftar antrean, penagihan, KYC, analitik grafik (`10A`), kondisi fasilitas (`10B` `CMP-25`), bukti verifikasi (`11A`), checklist/timeline (`12A`/`12B`), pengumuman (`8.`), resource/auth (`9.`), serta galeri foto (`6.` `CMP-24`) wajib menggunakan permukaan putih murni `#FFFFFF` tanpa gradient bodi kartu (`box-shadow: none`, **100% borderless `border: none`**) di atas kanvas `#F4F5F7` bersih agar teks angka, badge status, dan foto tetap terjaga keterbacaannya (`21:1`); radius sudut `24px` (`--radius-card`) untuk kartu utama dan `20px` untuk tile/notice/resource, separator internal `box-shadow: inset 0 1px 0 #F1F5F9`. Sorotan bagian dalam selektif memakai *whisper gradient* (`#FFFBF7→#FFF7ED` & `#FFFBFB→#FEF2F2`) terbatas pada **maksimal 1 strip fokus tunggal** atau banner (`.card-insight-strip`, `.access-strip`, `.invoice-hero-panel`, `.notice-card`, `.checklist-hero-band`, langkah aktif timeline `12B`, peringatan berkas `11A`, dan kunci terbuka `11B`), sedangkan item berulang `.checklist-row` dan `.card-bento-tile.is-warm` memakai tint solid `#FFF7ED` datar.
- **Hover & Selection State (Konsistensi Sistem)**: Kartu interaktif mematuhi **Zero Hover Shadow** (`box-shadow: none`) & **Zero Hover Translate** — pada *action strip* `.card-action-strip` feedback `:hover` menggeser tint permukaan tipis `#F8FAFC` plus panah internal, baris daftar dalam kartu (`.card-list-row`) memakai permukaan putih bersih `#FFFFFF` (`:hover` `#F8FAFC`) dengan pemisah *borderless* `inset 0 -1px 0 #F1F5F9` (hanya item sorotan `.is-brand` / `.is-urgent` yang memakai tint status), sedangkan pada `.room-tile` (`4.`) dan `.property-card` (`6.`) latar kartu tetap tenang (zero flash background) dan feedback `:hover` berfokus menyalakan tombol panah bulat internal (`.room-tile-circle-btn` / `.circle-arrow-btn.on-photo`). State `.is-selected` memakai cincin borderless `box-shadow: 0 0 0 2px #F97316` di atas `#FFFBF7`.
- **Tier 2 — Room Status Tile Gradient Semantik (Eksklusif `4.`)**: Khusus `4. Room Status Tile` (`SCR-015`, `SCR-041`) menggunakan gradasi permukaan semantik tipis (`#FFFFFF` → `#FFF7ED` / `#FEF2F2` / radial `rgba(249, 115, 22, 0.055)` untuk *Terisi*) plus thumbnail `48×48px` untuk identifikasi cepat keterisian kamar; varian kartu operasional lainnya (`1A`–`1C`, `2A`–`2B`, `3A`–`3B`, `7.`–`12.`) tetap menggunakan Tier 1 putih datar.
- **Tier 3 — Hero Atmospheric Gradient Showcase (`.hero-pop-card` & `.hero-orange-kivo`, `CMP-21` [LOCKED 2026-11-28])**: Puncak intensitas gradien untuk kartu sorotan utama dashboard (`5A`/`5B`): **`5A`** memakai langit gradien senja lembut `#FFFBF7`–`#FFF7ED`–`#FFEDD5` berhias awan `.hero-pop-sky-clouds`, badge `CMP-05` `Okupansi 96%`, tipografi metrik kanan-atas `.hero-pop-kpi` (`26px` bold langsung di atas langit + pill tren `#FFFFFF`/`#C2410C`), panggung gradien oranye `#FF8A24`–`#EA580C` bersudut lengkung `40px` + cutout `assets/images/hero-kost-building.png`, stack avatar `CMP-09`, CTA `.btn.btn-solid-dark.hero-pop-cta` (`CMP-01`), & dots `.hero-pop-dots`; **`5B`** memakai gradien senada (`#FF8A24`–`#EA580C`, pengecualian resmi WCAG brand disetujui pengguna 2026-11-29) berhias `.hero-orange-clouds`, badge `.badge-white` `Mode Aman`, chip `.hero-sim-chips`, & floating `#FFFFFF` sheet bertombol `CMP-01` (`.btn.btn-primary`).
- **Media Property Card (`.property-card`, `CMP-24` [LOCKED 2026-11-28])**: Menggunakan `<button class="card-base is-interactive property-card">` Tier 1 `#FFFFFF` datar tanpa gradient bodi kartu agar foto kamar `16:10` (radius `16px`, borderless, top photo scrim halus `16%→0%` di bawah overlay, fallback gradasi lembut `#FFFBF7→#F1F5F9`) tetap bersih; cukup menampilkan 2 elemen sudut atas di foto (status badge `.badge-sm` kiri atas + `.circle-arrow-btn.on-photo` kanan atas bershadow tipis seragam `0 1px 3px rgba(0,0,0,0.08)` yang menyala saat seluruh kartu di-hover/focus dengan **Zero Hover Flash Background & Zero Hover Shadow**), lokasi ber-ikon map-pin, soft amenity pill chips `#F4F5F7` borderless (`#334155`), serta harga sewa IDR `tabular-nums`.
- **Signature Analytics & Ops (`10.`–`12.`, `CMP-25` [LOCKED 2026-11-28])**: `10A` grafik kapsul berarsir dengan target garis oranye & tooltip menyamping; `10B` (`CMP-25`) 3 meter kondisi fasilitas (`20 + 3 + 1 = 24 unit`) + CTA `.btn-black`; `11A` foto bukti pembayaran & meteran lokal `16:10` (`proof-transfer-bca.jpg` & `proof-kwh-meter.jpg`) + anti-duplikasi; `11B` panel privasi UU PDP non-duplikatif (`Caretaker` vs `Manajer Cabang`); `12A` checklist `.custom-checkbox` + progres hero `75%`; `12B` timeline 4-tahap tiket SLA.

### 7.6 Data Table & Mobile Reflow System (`CMP-12` — 100% Borderless) — [LOCKED 2026-11-28]
- **100% Borderless & Tipografi Finansial**: Baik `.table-estify` (*Floating Pill-Rows*, `border-spacing: 0 8px`, sudut `16px`) maupun `.table-ledger` (*Dense Append-Only Ledger*, separator lembut `inset 0 -1px 0 #F1F5F9`) wajib memakai `border: none`, `Poppins` `tabular-nums` rata kanan pada nominal IDR, serta header kolom uppercase `#475569` (`6.95:1` WCAG AA di `#F4F5F7`).
- **Hierarki Fokus & Komponen Aksi**: Toolbar memakai `.table-toolbar.is-stacked` ber-ringkasan `.table-inline-metrics`, tab filter `.btn-group` (`CMP-01` `#FFFFFF`/`#000000` di atas `#F1F5F9`), dan Filter Pill Select (`CMP-04`). Tiap baris menampilkan **maksimal satu pil status** (`Lunas` `.badge-brand`, `Verifikasi` `.badge-dark`, `Menunggu` `.badge-neutral`, `Terlambat` `.badge-error.is-solid` beserta nominal `.is-error` `#B91C1C`), status baris `overdue`/`.is-row-selected` memakai tint solid datar (`#FEF2F2`/`#FFF7ED` tanpa gradient), didampingi aksi kontekstual teks ringan `.table-verb-link` ber-hit-area `44px`. Dock aksi massal `.table-bulk-bar` memakai permukaan `#000000` flat (`box-shadow: none`) dengan tombol `CMP-01` `.btn.btn-primary.btn-sm` & `.btn.btn-secondary.btn-sm` putih (`36px`, dengan guard baris belum lunas `data-status !== 'paid'`) serta tombol tutup `36px`.
- **Append-Only Ledger & Mobile Card Reflow (<640px)**: Buku Kas & audit trail memakai kronologi *descending*, badge ref `.table-ledger-ref` (`var(--font-family)` `tabular-nums`), status `VOIDED` merah lembut `.badge-error`, serta footer `.table-ledger-footer.is-whisper` bertint solid `#FFF7ED` datar tanpa hard-delete. Scroll horizontal aktif pada `641px–1120px`, dan pada `<640px` seluruh baris otomatis membongkar susunannya menjadi tumpukan kartu key-value `[data-label]` dengan `.table-check-col` melebar penuh.

### 7.7 Overlays, Modals & Dialogs (`CMP-13` & `CMP-14` — 100% Borderless) — [LOCKED 2026-11-29]
- **Modal Dialog (`.modal-content`, `CMP-13`)**: Backdrop `rgba(0, 0, 0, 0.45)` ber-blur (`z-index: 50`, pengecualian layar dari aturan `backdrop-blur` kartu/popover di `§6.2`), permukaan modal `#FFFFFF` merata (header, body, footer) **100% borderless (`border: none`)** dengan pemisah internal `inset` (`#F1F5F9`), lebar `520px` (`.is-lg` `680px`), `.modal-close-btn` (`#F1F5F9`/`#475569`, ikon `16px`) ber-hit-area `44px`, input `CMP-02`/`CMP-03` asli tanpa override, validasi `CMP-10`, *focus-trap* `Tab`/`Shift+Tab`, scroll-lock `body.is-modal-open`, penutupan via `ESC`/klik backdrop, dan transformasi *bottom sheet* pada `< 640px`.
- **Modal Destruktif (`CMP-14`)**: Menyajikan `.confirm-target-box` (`#FEF2F2` ringkasan entri target `VOIDED`), verifikasi wajib ketik **`HAPUS`**, pengisian alasan audit (`.input-header-row` dengan penghitung karakter, min. 5 karakter), serta tombol `.btn-destructive-solid` (`#E2E8F0`/`#475569` terkunci → `#B91C1C`/`#FFFFFF` saat aktif — pengecualian resmi `SubmitButton Rule` disetujui pengguna pada 2026-11-29).

### 7.8 Feedback & State Displays
- **Toast Notifications (`.toast`, `CMP-15` [LOCKED 2026-11-29], 100% Borderless Pure 4-Color)**: Container `z-index: 60` (`max 4` aktif dengan prioritas mempertahankan toast persisten), kartu **100% `border: none`** ber-radius `20px` dan `.icon-box-sm.is-circle` tanpa garis tepi kiri (`Berhasil` `.toast-brand` `#FFFFFF`, `Informasi` `.toast-neutral` `#FFFFFF`, `Perlu Perhatian` `.toast-error` `#FEF2F2`, `Mode Offline` `.toast-offline` `#000000`), tombol tutup `.toast-close-btn` ber-hit-area `44px`, toast sukses/info auto-dismiss `4,5` detik ber-jeda hover/fokus, serta toast error & mode offline selalu `role="alert"` (`aria-live="assertive"`) dan persisten.
- **Empty State (`.empty-state`, `CMP-16` [LOCKED 2026-11-29], 100% Borderless Pure 4-Color)**: Kontainer **100% `border: none`** bebas *dashed border* maupun *dot pattern* di atas `#F4F5F7`: mencakup kartu Filter 0 Hasil (`#FFFFFF` + wireframe `.empty-visual` `88×60` + eyebrow), Onboarding Cabang Baru (`.is-whisper` `#FFFBF7→#FFF7ED` + wireframe `.is-brand` + 3 `.empty-step-pill`), Strip Compact Horizontal (`.is-compact` `#FFFFFF`), Strip Pemulihan Error (`.is-compact.is-error` `#FEF2F2` solid datar), serta `.is-subtle` (`#F8FAFC`).
- **SearchInput System (`.pill-input-box.is-search`, `CMP-17` [LOCKED 2026-11-29], 100% Borderless Pure 4-Color)**: Kapsul pencarian ber-radius `9999px` (`44px`, reset *native WebKit clear button*, tombol hapus `.input-icon-btn` `36×36px` ber-hit-area `44px` hover `#E2E8F0` & fokus ring independen, shortcut `Esc`) dalam 3 konteks resmi: **`1.` Directory Live Search** di atas `#F4F5F7` (`#FFFFFF` hover `#F8FAFC`, hasil `#FFFFFF` berisi `40×40px` foto avatar `CMP-09` + thumbnail kamar `.search-row-thumb`, sorotan `<mark>` `#C2410C`/`#FFF7ED`, pil cepat `.btn-group` `#E2E8F0`, & kontrol *Segarkan* / skeleton), **`2.` Inset Search & Disabled** dalam kartu `.search-white-card` (`#FFFFFF` hover `#F4F5F7`; *Disabled* `#F1F5F9`/`#475569`), serta **`3A`/`3B` Public Hero Search (`SCR-001`)** (`3A` `#FF8A24–#EA580C` dengan `hero-kost-building.png` menempel kanan-bawah + `.search-hero-dock` kiri + `.btn-solid-dark` — pengecualian resmi WCAG brand disetujui pengguna 2026-11-29; `3B` `.search-photo-card` berfoto terbuka tanpa tirai gelap, floating dock membelah tepi foto, & `.btn-primary`).
- **PermissionGate RBAC System (`.rbac-showcase`, `CMP-18` [LOCKED 2026-11-29], 100% Borderless Pure 4-Color)**: Pembungkus kontrol akses 6 peran resmi (`Owner`, `Branch Manager`, `Finance`, `Caretaker`, `Tenant`, `Super Admin`) di atas `#F4F5F7` ber-radius `24px` (`border: none`, `box-shadow: none`) dengan navigasi tab WAI-ARIA `ArrowLeft`/`ArrowRight`/`Home`/`End`, menampilkan 4 pola proteksi domain nyata: **Gate Rekening Bank (`SCR-039`)** eksklusif `Owner` + fallback strip `#F8FAFC`, **Void Kas (`SCR-035`)** multi-tier *Zero Self-Approval* vs `.is-denied` (`#FEF2F2`/`#B91C1C`), **Tarif & Kontrak (`SCR-019`)** mode *omit*, serta **Identitas NIK & KTP (`SCR-018` UU PDP)** dengan masking `3273********0004` untuk `Caretaker` dan tautan teraudit global untuk `Super Admin`.
- **SupervisorOverrideModal System (`#modal-override-demo`, `CMP-19` [LOCKED 2026-11-29], 100% Borderless Pure 4-Color)**: Dialog otorisasi ganda milik `Owner` memakai kerangka `#FFFFFF` + `.modal-header-lead` + `.confirm-target-box` (varian `.is-whisper-target` untuk `SCR-039`) dengan 2 metode verifikasi resmi: **`1.` Segmented 6-Digit PIN** (`.override-pin-grid` + 6 slot `.override-pin-digit` `min-height: 44px`, `#FFFFFF` → `#F4F5F7` hover → `#FFFBF7` terisi → `#EA580C` focus ring → `#FEF2F2` error, auto-advance/Backspace/Arrow/Paste + `.override-pin-toggle`) untuk penghapusan piutang macet (`SCR-042`) & *Void* kas dari `CMP-18` (`SCR-035`), serta **`2.` Re-Autentikasi Kata Sandi Owner** (`SCR-039`) memakai kontrol `[data-password-toggle]` + alasan audit wajib `>=5` karakter terhubung `data-char-counter`, fokus otomatis elemen terlihat melalui siklus `modal:opening`/`modal:closed`, dan konfirmasi `.toast-brand`.
- **AuditActionBadge System (`#cmp-20`, `CMP-20` [LOCKED 2026-11-29], 100% Borderless Pure 4-Color)**: Lencana audit trail `CMP-05` regular (`12px`) & padat tabel (`.badge-sm` `11px`, hit-area `44px` via `inset: -12px 0`, hover/open surface shift selaras `CMP-01` `#FFEDD5`/`#E2E8F0`/`#FEE2E2`/`#262626` + `active: scale(0.98)`) untuk 4 varian status (`brand` verifikasi, `neutral` pembaruan/aktor `Sistem Cron Bulanan`, `error` voided, `dark` UU PDP) dengan tooltip putih `#FFFFFF` merata (`border: none`, radius `16px`, bayangan mengambang dua-lapis `rgba(0,0,0,0.14)` / `rgba(0,0,0,0.08)`, panah putih berbayangan tipis, separator `inset #F1F5F9`, pill `.audit-tooltip-ref` termasuk `.is-dark` `#000000`/`#FFFFFF`, hierarki nilai `#000000`/`600` & `.is-muted` `#334155`/`500`, serta strip opsional `Before → After` `.audit-tooltip-diff` `#F8FAFC`), lengkap dengan penyesuaian tepi viewport (`is-below` / `--audit-shift`), dukungan sentuh, dan navigasi `Tab`/`Enter`/`Esc`.

### 7.9 Signature Domain Organisms Estify (`docs/design/organisms/index.html`) — [LOCKED 2026-11-29]
- **Hero Orange Property Card (`.hero-pop-card` / `.hero-orange-kivo`, `CMP-21` [LOCKED 2026-11-28])**: Kartu sorotan cabang & simulasi billing gradien oranye (`#FF8A24`–`#EA580C`) dengan awan, cutout `hero-kost-building.png`, avatar stack `CMP-09`, dan carousel cabang.
- **Radial Tachometer Ray Gauge (`.tachometer-visual`, `CMP-22` [LOCKED 2026-11-29])**: Gauge setengah lingkaran `144×76px` (`.is-lg` `196×102px`) berbasis tepat **25 garis jarum memancar** (*radial ray ticks*, mode utama *Arc + 25 Rays* dan mode alternatif *25 Discrete Ray Ticks*) dalam palet Pure 4-Color (`brand` `#F97316`/`#C2410C`, `dark` `#000000`, `error` `#B91C1C`) dengan kapsul tren persentase di tengah, `role="meter"`, serta reflow carousel horizontal `<640px`.
- **PillNavGroup & Mobile Topbar Collapse (`.top-nav`, `.nav-pill-group`, `CMP-23` [LOCKED 2026-11-30])**: Kapsul topbar putih mengambang penuh **Floating White Pill** (`height: 68px` desktop / `60px` mobile, `border-radius: 9999px`, `#FFFFFF`, `box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04)`, **100% borderless**) di atas kanvas Clean Flat `#F4F5F7`, berisi logo, kapsul trek `#F4F5F7` dengan pil aktif Pure Black (`#000000`), klaster aksi `44px` `#F4F5F7`, profil pengguna `CMP-04`, switcher 6 peran RBAC, navigasi keyboard `ArrowLeft`/`ArrowRight`/`Home`/`End`, dan drawer kolaps seluler (`.nav-mobile-frame` `#F4F5F7`, `<=960px` / `03-mobile-view.png`).
- **Media Property Card (`.property-card`, `CMP-24` [LOCKED 2026-11-28])**: Kartu kamar Tier 1 `#FFFFFF` foto `16:10`, fallback `#FFFBF7→#F1F5F9`, 2 overlay sudut atas, & tarif `tabular-nums`.
- **Hatched Bar Chart & Building Condition Meters (`CMP-25` [LOCKED 2026-11-28])**: Kapsul vertikal berarsir diagonal pada segmen atas dengan target garis putus-putus & floating tooltip, berpasangan dengan 3 progress bar kondisi fasilitas Pure 4-Color dan tombol `.btn-black`.
- **CurrencyInput (`.pill-input-box [data-currency-input]`, `CMP-26` [LOCKED 2026-11-29])**: Input nominal Rupiah `100% borderless` berbasis `inputmode="numeric"` dengan pemisah ribuan titik otomatis, kursor stabil saat hapus melewati `.`, normalisasi tempelan `,00`, penolakan nilai negatif, dan batas maks. 13 digit (dilengkapi kalkulator sewa & deposit `.card-bento-3` dan preset `.btn-group.is-compact.is-dark-pills`).
- **MessageContactWidget (`.msg-widget-grid`, `.msg-contact-row`, `CMP-27` [LOCKED 2026-11-29])**: Daftar thread **Tiket Perbaikan & Caretaker** `100% borderless` (`F-16`, `SCR-011`, `SCR-025`, `SCR-014` — tanpa DM umum) memakai `Poppins` seragam (`SemiBold 600` judul/tombol/badge, `Medium 500` subtitle `13px` & metadata waktu `12px`, `Regular 400` isi pesan `14px` ber-`line-height: 1.55`); lengkap avatar `CMP-09`, cuplikan kode tiket, counter merah `CMP-05`, filter `CMP-04` (`Semua Tiket` / `Belum Dibaca` / `Urgent SLA`), header ringkas ber-ikon `.msg-wa-icon-btn` (`wa.me` `F-15`), dan kapsul balas `.msg-composer-pill`.
