import { PANCAWARA, SAPTAWARA, SIKLUS_CATUR, SIKLUS_PANCA, type CycleResult, type WewaranItem } from "../constants/wewaran";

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
