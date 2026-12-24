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
  badgeColor: string;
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
 * Note: remainder 0 is equivalent to order 4 (Pati)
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
 * Note: remainder 0 is equivalent to order 5 (Pati)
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