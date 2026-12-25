# Plan: wewaran

Created: 2026-12-24
Baseline: root project directory `/home/igks/apps/harmony/` (Vite scaffold already in place, not a subdirectory)
Issue list: none
Replaces: none

Execute with the `plan-execute` skill: `execute .agent/.plans/PLAN_wewaran.md`. One task per run; the agent commits each task and opens one PR per phase; the owner reviews each phase.

---

## §0 How to execute this plan

### 0.1 Before you start

- Review this plan fully. Only begin editing code after explicit approval.
- Project root is `/home/igks/apps/harmony/` (Vite scaffold already in place at root, not in a subdirectory).
- Confirm `AGENTS.md` lint/format/typecheck/test/build commands (none present yet; use Vite defaults: `npm run build`, `npm run typecheck`).

### 0.2 Status legend

`[ ]` not started, `[~]` interrupted/in progress, `[x]` done, `[!]` blocked, `[-]` skipped.

### 0.3 Phase gate command

`npm run typecheck && npm run build` (Vite). No test command configured yet.

### 0.4 Self-review checklist

- [ ] TypeScript strict typecheck passes
- [ ] Vite build passes
- [ ] Referensi tanggal verified: `1970-01-01` = Kamis/Wage, `1945-08-17` = Jumat/Legi
- [ ] `mod()` handles negative diffs correctly
- [ ] All Do bullets for the task completed

---

## §1 Goal and scope

**Goal:** Aplikasi web 100% _client-side_ untuk menghitung **Saptawara**, **Pancawara**, total **Urip (Neptu)** dari tanggal lahir dan hari ini (atau tanggal target), lalu memetakan hasilnya ke siklus **Guru–Ratu–Lara–Pati** (Mod 4) dan **Sri–Lungguh–Gedhong–Loro–Pati** (Mod 5) lengkap dengan interpretasi pesannya.

**Alur utama:**

1. Kali pertama peluncuran: user memasukkan **nama** dan **tanggal lahir** → disimpan ke `localStorage`.
2. Sistem menghitung hari ini + tanggal lahir → menampilkan hasil keselarasan.
3. Peluncuran berikutnya: sistem langsung menghitung hari ini + tanggal lahir dari `localStorage` → menampilkan hasil (nama tetap teringat).
4. Format pesan hasil:

```
Hi, <user name> keselarasan semestamu hari ini adalah <label>.
<summary>
<message>
```

**Out of scope:** Backend/API; server-side rendering; user accounts beyond `localStorage` name + birthday persistence; tanggal target custom (hanya hari ini).

---

## §2 Status board

| #   | Phase                | Status      | Depends on | Exit gate                            |
| --- | -------------------- | ----------- | ---------- | ------------------------------------ |
| 1   | Core Logic           | DONE        | —          | gate green + referensi tanggal lolos |
| 2   | UI & Interaktivitas  | DONE        | 1          | gate green + App merender            |
| 3   | Enhancement Opsional | DONE        | 2          | gate green                           |

One PR per phase.

---

## §3 Decision log

| ID  | Decision                                                                            | Default                 | Status   |
| --- | ----------------------------------------------------------------------------------- | ----------------------- | -------- |
| D-1 | Tech stack: React (Vite + TS) + Tailwind                                            | React Vite TS Tailwind  | approved |
| D-2 | State & storage: `useState`/`useMemo` + `localStorage` (name + birthDate, required) | `localStorage` required | approved |
| D-3 | Epoch: `1970-01-01` = Kamis (index 4), Wage (index 3)                               | Kamis/Wage              | approved |
| D-4 | Helper: `mod(n,m) = ((n % m) + m) % m` for negative-safe modulo                     | `mod`                   | approved |
| D-5 | No backend/API; deterministic in browser                                            | none                    | approved |

---

## §4 Phase 1 — Core Logic

**Exit:** Semua task `[x]`, gate lolos, referensi tanggal diverifikasi.

### Reference: Tech Stack & Arsitektur

- **Framework:** React (Vite + TypeScript)
- **Styling:** Tailwind CSS
- **State & Storage:** React `useState` / `useMemo` + `localStorage` (untuk menyimpan nama + tanggal lahir user agar tidak input ulang)
- **Backend / API:** Tidak ada (semua perhitungan deterministik di sisi browser menggunakan `Date.UTC` + modulo murni)

### Reference: Struktur Proyek

```text
src/
├── constants/
│   └── wewaran.ts          # Enum/Data Saptawara, Pancawara, Siklus 4 & Siklus 5
├── utils/
│   └── wewaranCalc.ts      # Fungsi modulo murni, epoch 1970, kalkulasi hasil
├── components/
│   ├── DateInputCard.tsx   # Input tanggal lahir & tanggal target (default: hari ini)
│   ├── WewaranBadge.tsx    # Tampilan ringkas Hari + Pasaran + Urip
│   └── ResultCard.tsx      # Hasil siklus Mod 4 & Mod 5 beserta pesan/arti
├── App.tsx                 # Layout utama & penggabungan state
└── main.tsx
```

- [x] **P1-1 — Setup Vite + React + TS + Tailwind**
  - Konfirmasi proyek Vite React TS sudah di-scaffold di root project (tidak ada subdirektori baru)
  - `npm install`
  - Instal `tailwindcss postcss autoprefixer`, inisialisasi Tailwind (`npx tailwindcss init -p`)
  - Konfigurasi `tailwind.config.ts` content paths ke `src/**/*.{ts,tsx}`
  - Tambahkan Tailwind directives ke `src/index.css`
  - Verify: `npm run dev` berjalan tanpa error
  - Verify: `npm run build` lolos tanpa error

- [x] **P1-2 — Buat `src/constants/wewaran.ts`**
  - Buat file dengan interface `WewaranItem` dan `CycleResult`
  - Ekspor `SAPTAWARA` (7 item, index 0–6)
  - Ekspor `PANCAWARA` (5 item, index 0–4)
  - Ekspor `SIKLUS_CATUR` record dengan kunci 1, 2, 3, 0
  - Ekspor `SIKLUS_PANCA` record dengan kunci 1, 2, 3, 4, 0
  - Verify: `npm run typecheck` lolos
  - Verify: `SAPTAWARA[4].name === "Kamis" && SAPTAWARA[4].urip === 8`
  - Verify: `PANCAWARA[3].name === "Wage" && PANCAWARA[3].urip === 4`

- [x] **P1-3 — Buat `src/utils/wewaranCalc.ts`**
  - Buat file dengan `mod()`, `calculateWewaran()`, `calculateFortune()`, `getTodayDateString()`
  - Gunakan `Date.UTC`, EPOCH `1970-01-01`, `EPOCH_SAPTA_INDEX = 4`, `EPOCH_PANCA_INDEX = 3`
  - `mod(n,m) = ((n % m) + m) % m`
  - Verify: `calculateWewaran("1970-01-01").saptawara.name === "Kamis"`
  - Verify: `calculateWewaran("1970-01-01").pancawara.name === "Wage"`
  - Verify: `calculateWewaran("1945-08-17").saptawara.name === "Jumat"`
  - Verify: `calculateWewaran("1945-08-17").pancawara.name === "Legi"`
  - Verify: `mod(-1, 7) === 6`
  - Verify: `npm run typecheck` lolos

- [x] **P1-4 — Verifikasi referensi tanggal**
  - Tuliskan skrip/tes verifikasi kecil yang menegaskan referensi tanggal
  - Konfirmasi `1970-01-01` = Kamis Wage, `1945-08-17` = Jumat Legi
  - Verify: Semua assert referensi tanggal lolos

---

## §5 Phase 2 — UI & Interaktivitas

### Reference: Data & Enum (`src/constants/wewaran.ts`)

```ts
export interface WewaranItem {
  index: number;
  name: string;
  baliName: string;
  jawaName: string;
  urip: number;
}

export interface CycleResult {
  remainder: number;
  label: string;
  badgeColor: string; // Tailwind color class
  summary: string;
  message: string;
}

/**
 * Saptawara (Siklus 7 Hari)
 * Index 0 = Minggu ... Index 6 = Sabtu
 */
export const SAPTAWARA: WewaranItem[] = [
  { index: 0, name: "Minggu", baliName: "Redite", jawaName: "Minggu", urip: 5 },
  { index: 1, name: "Senin", baliName: "Soma", jawaName: "Senin", urip: 4 },
  {
    index: 2,
    name: "Selasa",
    baliName: "Anggara",
    jawaName: "Selasa",
    urip: 3,
  },
  { index: 3, name: "Rabu", baliName: "Buda", jawaName: "Rabu", urip: 7 },
  { index: 4, name: "Kamis", baliName: "Wraspati", jawaName: "Kamis", urip: 8 },
  { index: 5, name: "Jumat", baliName: "Sukra", jawaName: "Jumat", urip: 6 },
  {
    index: 6,
    name: "Sabtu",
    baliName: "Saniscara",
    jawaName: "Sabtu",
    urip: 9,
  },
];

/**
 * Pancawara (Siklus 5 Hari / Pasaran)
 * Index 0 = Legi/Umanis ... Index 4 = Kliwon
 */
export const PANCAWARA: WewaranItem[] = [
  { index: 0, name: "Legi", baliName: "Umanis", jawaName: "Legi", urip: 5 },
  { index: 1, name: "Pahing", baliName: "Paing", jawaName: "Pahing", urip: 9 },
  { index: 2, name: "Pon", baliName: "Pon", jawaName: "Pon", urip: 7 },
  { index: 3, name: "Wage", baliName: "Wage", jawaName: "Wage", urip: 4 },
  { index: 4, name: "Kliwon", baliName: "Kliwon", jawaName: "Kliwon", urip: 8 },
];

/**
 * Siklus 4: Guru - Ratu - Lara - Pati (Modulo 4)
 * Catatan: sisa 0 setara dengan urutan ke-4 (Pati)
 */
export const SIKLUS_CATUR: Record<number, CycleResult> = {
  1: {
    remainder: 1,
    label: "Guru",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
    summary: "Kebijaksanaan, Belajar & Rencana",
    message:
      "Hari ini sangat mendukung untuk belajar hal baru, menyusun strategi, mencari solusi, atau meminta nasihat dari orang yang lebih berpengalaman.",
  },
  2: {
    remainder: 2,
    label: "Ratu (Raja)",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    summary: "Kepemimpinan & Urusan Resmi",
    message:
      "Hari ini baik untuk mengambil keputusan penting, memimpin rapat, melakukan negosiasi, atau menyelesaikan urusan resmi.",
  },
  3: {
    remainder: 3,
    label: "Lara",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    summary: "Ujian, Hambatan & Kehati-hatian",
    message:
      "Cenderung rentan kelelahan atau hambatan kecil. Sebaiknya kurangi risiko besar, jaga kesehatan, dan fokus pada rutinitas harian.",
  },
  0: {
    remainder: 0,
    label: "Pati",
    badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
    summary: "Akhir, Buntu & Jeda",
    message:
      "Kurang disarankan untuk memulai usaha baru atau transaksi bernilai besar. Gunakan hari ini untuk evaluasi, penyelesaian tanggungan, atau beristirahat.",
  },
};

/**
 * Siklus 5: Sri - Lungguh - Gedhong - Loro - Pati (Modulo 5)
 * Catatan: sisa 0 setara dengan urutan ke-5 (Pati)
 */
export const SIKLUS_PANCA: Record<number, CycleResult> = {
  1: {
    remainder: 1,
    label: "Sri",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    summary: "Rezeki, Kelancaran & Selamat",
    message:
      "Membawa energi kemudahan dan keberlimpahan. Baik untuk aktivitas produktif, silaturahmi, dan mencari rezeki.",
  },
  2: {
    remainder: 2,
    label: "Lungguh",
    badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
    summary: "Kedudukan, Karier & Kepercayaan",
    message:
      "Sangat baik untuk urusan pekerjaan, membangun reputasi, presentasi, atau mengambil tanggung jawab baru.",
  },
  3: {
    remainder: 3,
    label: "Gedhong",
    badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
    summary: "Materi, Harta & Keuangan",
    message:
      "Cocok untuk mengelola keuangan, perencanaan investasi, menabung, atau menyelesaikan urusan jual-beli.",
  },
  4: {
    remainder: 4,
    label: "Loro",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    summary: "Rintangan & Perlu Waspada",
    message:
      "Ada potensi hambatan atau kelelahan. Tetap tenang, periksa ulang setiap detail pekerjaan, dan hindari keputusan terburu-buru.",
  },
  0: {
    remainder: 0,
    label: "Pati",
    badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
    summary: "Kebuntuan & Kehilangan",
    message:
      "Kurang ideal untuk memulai proyek atau investasi baru. Lebih baik tunda keputusan besar dan fokus pada hal-hal yang sudah berjalan.",
  },
};
```

### Reference: Logika Perhitungan (`src/utils/wewaranCalc.ts`)

**Aturan Penting:**

1. Gunakan `Date.UTC(year, month - 1, day)` agar bebas dari bug zona waktu (WIB/WITA/WIT) dan _Daylight Saving Time_.
2. Gunakan **Epoch `1970-01-01`** = **Kamis (`index 4`)**, **Wage (`index 3`)**.
3. Gunakan helper **`mod(n, m) = ((n % m) + m) % m`** agar tanggal sebelum tahun 1970 (`diffDays` negatif) tetap menghasilkan indeks positif yang valid.

```ts
import {
  PANCAWARA,
  SAPTAWARA,
  SIKLUS_CATUR,
  SIKLUS_PANCA,
  type CycleResult,
  type WewaranItem,
} from "../constants/wewaran";

const MS_PER_DAY = 86_400_000;
const EPOCH_UTC = Date.UTC(1970, 0, 1); // 1 Jan 1970 = Kamis (4), Wage (3)
const EPOCH_SAPTA_INDEX = 4;
const EPOCH_PANCA_INDEX = 3;

export interface WewaranDateInfo {
  dateStr: string;
  saptawara: WewaranItem;
  pancawara: WewaranItem;
  totalUrip: number;
}

export interface CombinedFortuneResult {
  birthInfo: WewaranDateInfo;
  targetInfo: WewaranDateInfo;
  combinedUrip: number;
  caturResult: CycleResult; // Mod 4: Guru, Ratu, Lara, Pati
  pancaResult: CycleResult; // Mod 5: Sri, Lungguh, Gedhong, Loro, Pati
}

/** Modulo murni — aman untuk angka negatif (tanggal < 1970) */
export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/** Hitung Saptawara, Pancawara, dan Total Urip dari format "YYYY-MM-DD" */
export function calculateWewaran(dateStr: string): WewaranDateInfo {
  const [y, m, d] = dateStr.split("-").map(Number);
  const targetUtc = Date.UTC(y, m - 1, d);
  const diffDays = Math.floor((targetUtc - EPOCH_UTC) / MS_PER_DAY);

  const saptawara = SAPTAWARA[mod(EPOCH_SAPTA_INDEX + diffDays, 7)];
  const pancawara = PANCAWARA[mod(EPOCH_PANCA_INDEX + diffDays, 5)];

  return {
    dateStr,
    saptawara,
    pancawara,
    totalUrip: saptawara.urip + pancawara.urip,
  };
}

/** Hitung gabungan Tanggal Lahir + Tanggal Target (default: Hari Ini) */
export function calculateFortune(
  birthDateStr: string,
  targetDateStr: string,
): CombinedFortuneResult {
  const birthInfo = calculateWewaran(birthDateStr);
  const targetInfo = calculateWewaran(targetDateStr);
  const combinedUrip = birthInfo.totalUrip + targetInfo.totalUrip;

  return {
    birthInfo,
    targetInfo,
    combinedUrip,
    caturResult: SIKLUS_CATUR[mod(combinedUrip, 4)],
    pancaResult: SIKLUS_PANCA[mod(combinedUrip, 5)],
  };
}

/** Helper mendapatkan tanggal hari ini dalam format YYYY-MM-DD (lokal user) */
export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
```

**Exit:** Semua task `[x]`, gate lolos, aplikasi merender dan bereaksi terhadap perubahan tanggal.

- [x] **P2-1 — Komponen `DateInputCard`**
  - Buat `src/components/DateInputCard.tsx`
  - Input `type="text"` untuk **Nama** (wajib, kali pertama peluncuran)
  - Input `type="date"` untuk **Tanggal Lahir** (wajib)
  - Simpan nama + tanggal lahir ke `localStorage`; di peluncuran berikutnya sudah terisi otomatis (hidrasi)
  - Emit `name` dan `birthDate` ke parent lewat `onChange`
  - Verify: Merender input nama dan input tanggal lahir
  - Verify: Nilai terhidrasi dari `localStorage` saat mount

- [x] **P2-2 — Komponen `WewaranBadge`**
  - Buat `src/components/WewaranBadge.tsx`
  - Tampilkan ringkas Hari + Pasaran + Urip secara kompak
  - Verify: Merender nama saptawara, nama pancawara, dan total urip

- [x] **P2-3 — Komponen `ResultCard`**
  - Buat `src/components/ResultCard.tsx`
  - Tampilkan pesan hasil dengan format: `Hi, <user name> keselarasan semestamu hari ini adalah <label>.\n<summary>\n<message>`
  - Tampilkan Siklus 4 (rumus, badge, summary, message) dan Siklus 5 (rumus, badge, summary, message)
  - Verify: Merender `caturResult` dan `pancaResult` label serta pesan dengan nama user

- [x] **P2-4 — `App.tsx` layout & wiring state**
  - Buat `src/App.tsx` menggabungkan `DateInputCard`, `WewaranBadge` (×2), `ResultCard`
  - `useState` untuk `name`, `birthDate`; `useMemo` untuk `calculateFortune(birthDate, todayDateString)`
  - Tidak ada input Tanggal Target (selalu gunakan `getTodayDateString()`)
  - Verify: `App` merender tanpa error
  - Verify: Mengubah nama/tanggal memperbarui hasil; `localStorage` mempertahankan data

- [x] **P2-5 — `main.tsx` + verifikasi build**
  - Buat `src/main.tsx` merender `App` ke `#root`
  - Perbarui `index.html` jika diperlukan
  - Verify: `npm run build` lolos
  - Verify: `npm run typecheck` lolos

---

## §6 Phase 3 — Enhancement Opsional

### Reference: Alur UI & Komponen (Tailwind CSS)

1. **Header Ringkas:** Judul aplikasi + subjudul _"Hitung Wewaran & Kecenderungan Hari Ini"_.
2. **Input Card (`DateInputCard`):**

- Input `type="text"` untuk **Nama** (wajib, kali pertama peluncuran).
- Input `type="date"` untuk **Tanggal Lahir** (wajib).
- Kedua nilai disimpan ke `localStorage`; di peluncuran berikutnya sudah terisi otomatis.
- Tidak ada input Tanggal Target (selalu gunakan hari ini).

3. **Ringkasan Urip (2 kolom di desktop, 1 kolom di mobile):**

- Kartu **Tanggal Lahir**: `Hari (Saptawara) Pasaran` • `Urip: X + Y = Z`
- Bar total gabungan: `Total Urip Gabungan = Urip Lahir + Urip Hari Ini`

4. **Kartu Hasil & Pesan (`ResultCard`):**

- Format pesan:
  ```
  Hi, <user name> keselarasan semestamu hari ini adalah <label>.
  <summary>
  <message>
  ```
- **Siklus 4 (Guru – Ratu – Lara – Pati):** Tampilkan rumus (`totalUrip mod 4 = sisa`), badge hasil (`label`), ringkasan, dan pesan saran.
- **Siklus 5 (Sri – Lungguh – Gedhong – Loro – Pati):** Tampilkan rumus (`totalUrip mod 5 = sisa`), badge hasil (`label`), ringkasan, dan pesan saran.

### Reference: Rencana Implementasi (Roadmap)

- **Fase 1 (Core Logic):** Setup project Vite React + TS + Tailwind, buat `wewaran.ts` & `wewaranCalc.ts`, verifikasi hasil terhadap tanggal referensi (mis. `1945-08-17` = Jumat Legi, `1970-01-01` = Kamis Wage).
- **Fase 2 (UI & Interaktivitas):** Form input nama + tanggal lahir, simpan ke `localStorage`, kartu detail urip, serta tampilan hasil Siklus 4 dan Siklus 5 yang responsif.
- **Fase 3 (Enhancement Opsional):**
- Tambah _tab/toggle_ untuk menampilkan kalender 7 hari ke depan guna membandingkan hari terbaik.
- Tambah _disclaimer_ singkat bahwa perhitungan ini merupakan warisan budaya/tradisi (_Wariga / Primbon_) dan bersifat reflektif.

**Exit:** Semua task yang dipilih `[x]` atau `[-]`, gate lolos.

- [-] **P3-1 — Simpan tanggal lahir ke `localStorage`**
  - Sudah diselesaikan di Fase 2 (P2-1, P2-4); tidak perlu tugas terpisah di Fase 3
  - Reason: `localStorage` name + birthDate persistence adalah core requirement, bukan enhancement

- [x] **P3-2 — Tab/toggle kalender 7 hari ke depan**
  - Tambah tab/toggle menampilkan 7 hari ke depan dengan wewaran & rekomendasi hari terbaik
  - Verify: Daftar perbandingan 7 hari merender

- [ ] **P3-3 — Disclaimer warisan budaya/tradisi**
  - Tambah disclaimer singkat bahwa perhitungan adalah warisan budaya (Wariga/Primbon) dan bersifat reflektif
  - Verify: Teks disclaimer hadir

---

## §7 Guardrails

- One phase per run. Execute all remaining tasks in the current phase, then stop. Never start a second phase in the same run.
- One branch per phase: `phase/<N>-<slug>`.
- One commit per task: `P<N>-<n>: <summary>`. Never amend, squash, or force-push.
- One PR per phase. Reuse existing PR; never open duplicates.
- Never merge a PR. Merging is the owner's approval.
- No comments in code unless the owner asks for them.
- Stop servers by PID or port, never `pkill -f node|nest|npm`.
- Never print, log, or commit secrets. `.env*` values stay out of reports, PR bodies, comments and notifications.

---

## §8 Traceability

| Item                 | Mapped to |
| -------------------- | --------- |
| SAPTAWARA (7 hari)   | §4 P1-2   |
| PANCAWARA (5 hari)   | §4 P1-2   |
| SIKLUS_CATUR (Mod 4) | §4 P1-2   |
| SIKLUS_PANCA (Mod 5) | §4 P1-2   |
| `mod()` helper       | §4 P1-3   |
| `calculateWewaran()` | §4 P1-3   |
| `calculateFortune()` | §4 P1-3   |
| `DateInputCard`      | §5 P2-1   |
| `WewaranBadge`       | §5 P2-2   |
| `ResultCard`         | §5 P2-3   |
| `App.tsx`            | §5 P2-4   |
| `main.tsx`           | §5 P2-5   |

---

## §9 Backlog

| Item       | Reason deferred |
| ---------- | --------------- |
| (none yet) | —               |

---

## §10 Progress log

| Date       | Phase   | Task | Note                                                                                                                                                  |
| ---------- | ------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-24 | Phase 1 | P1-1 | Setup Tailwind, postcss, typecheck/test scripts; npm run typecheck & build pass                                                                       |
| 2026-12-24 | Phase 1 | P1-2 | src/constants/wewaran.ts; SAPTAWARA[4].urip=8 & PANCAWARA[3].urip=4 verified                                                                          |
| 2026-12-24 | Phase 1 | P1-3 | src/utils/wewaranCalc.ts; mod/calculateWewaran/calculateFortune/getTodayDateString; 1970-01-01=Kamis Wage & 1945-08-17=Jumat Legi verified via vitest |
| 2026-12-24 | Phase 1 | P1-4 | wewaranCalc.test.ts (5 tests pass); reference dates verified                                                                                          |

| 2026-12-24 | Phase 1 | — | Phase 1 approved by owner |
| 2026-12-24 | Phase 2 | P2-1 | src/components/DateInputCard.tsx; Name + birthDate inputs, localStorage hydration, onChange emit; 3 tests pass (jsdom + RTL) |
| 2026-12-24 | Phase 2 | P2-2 | src/components/WewaranBadge.tsx; compact Hari + Pasaran + Urip display; 1 test pass |
| 2026-12-24 | Phase 2 | P2-3 | src/components/ResultCard.tsx + test; Siklus 4 & 5 sections with rumus/badge/summary/message; 1 test pass; component test infra added (jsdom, RTL, jest-dom, vitest config) |
| 2026-12-24 | Phase 2 | P2-4 | src/App.tsx rewritten; DateInputCard, WewaranBadge ×2, ResultCard wired with useMemo + calculateFortune |
| 2026-12-24 | Phase 2 | P2-5 | src/main.tsx renders App to #root; index.html script tag; build & typecheck pass |
| 2026-12-24 | Phase 2 | — | Phase 2 closed, awaiting review |
| 2026-12-24 | Phase 2 | — | Phase 2 approved by owner |
| 2026-12-24 | Phase 3 | P3-2 | src/App.tsx; tab/toggle 7-day calendar with wewaran & best-day mark; 1 test pass (jsdom + RTL) |
| 2026-12-24 | Phase 3 | P3-3 | src/App.tsx; disclaimer Wariga/Primbon cultural heritage added; 1 test pass (vitest jsdom) |
| 2026-12-24 | Phase 3 | Phase 3 approved by owner | Owner input derived from gh pr list: PR #3 (phase/3-enhancement-opsional) is MERGED; all tasks [x] (P3-2, P3-3); local branch phase/3-enhancement-opsional deleted |
| 2026-12-24 | Phase 3 | — | Phase 3 closed, awaiting review |
