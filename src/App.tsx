import { useMemo, useState } from "react";
import { DateInputCard } from "./components/DateInputCard";
import { WewaranBadge } from "./components/WewaranBadge";
import { ResultCard } from "./components/ResultCard";
import {
  calculateFortune,
  calculateWewaran,
  getTodayDateString,
} from "./utils/wewaranCalc";

export default function App() {
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [showSevenDays, setShowSevenDays] = useState(false);

  const todayStr = useMemo(() => getTodayDateString(), []);
  const fortune = useMemo(
    () => (birthDate ? calculateFortune(birthDate, todayStr) : null),
    [birthDate, todayStr],
  );

  const sevenDays = useMemo(() => {
    if (!birthDate) return [];
    const days: Array<{
      date: string;
      saptawaraName: string;
      pancawaraName: string;
      urip: number;
      best: boolean;
      combinedUrip: number;
      label: string;
      badgeColor: string;
    }> = [];
    const base = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(d.getDate() + i);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const dd = String(d.getDate()).padStart(2, "0");
      const dateStr = `${y}-${m}-${dd}`;
      const info = calculateWewaran(dateStr);
      const fortune = calculateFortune(birthDate, dateStr);
      days.push({
        date: dateStr,
        saptawaraName: info.saptawara.name,
        pancawaraName: info.pancawara.baliName,
        urip: info.totalUrip,
        best: false,
        combinedUrip: fortune.combinedUrip,
        label: fortune.caturResult.label,
        badgeColor: fortune.caturResult.badgeColor,
      });
    }
    const maxUrip = Math.max(...days.map((d) => d.combinedUrip));
    days.forEach((d) => {
      d.best = d.combinedUrip === maxUrip;
    });
    return days;
  }, [birthDate]);

  function handleDateChange(n: string, bd: string) {
    setName(n);
    setBirthDate(bd);
    localStorage.setItem("wewaran_name", n);
    localStorage.setItem("wewaran_birthDate", bd);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white py-3 text-center">
        <h1 className="text-3xl font-bold text-white my-1">Wewaran</h1>
        <p className="text-blue-100 text-lg">
          Hitung Wewaran & Keselarasan Hari Ini
        </p>
      </header>

      <main className="max-w-2xl mx-auto px-3 py-3 space-y-3">
        <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Data Diri</h2>
          <DateInputCard onChange={handleDateChange} />
        </section>

        {fortune && (
          <>
            <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">Ringkasan Urip</h2>
              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Tanggal Lahir</p>
                  <WewaranBadge
                    saptawaraName={fortune.birthInfo.saptawara.name}
                    pancawaraName={fortune.birthInfo.pancawara.baliName}
                    totalUrip={fortune.birthInfo.totalUrip}
                  />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">
                    Hari Ini (
                    {new Date(todayStr + "T00:00:00").toLocaleDateString(
                      "id-ID",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      },
                    )}
                    )
                  </p>
                  <WewaranBadge
                    saptawaraName={fortune.targetInfo.saptawara.name}
                    pancawaraName={fortune.targetInfo.pancawara.baliName}
                    totalUrip={fortune.targetInfo.totalUrip}
                  />
                </div>
                <p className="text-sm text-gray-700">
                  Total Urip Gabungan = {fortune.birthInfo.totalUrip} +{" "}
                  {fortune.targetInfo.totalUrip} = {fortune.combinedUrip}
                </p>
              </div>
            </section>

            <ResultCard
              userName={name}
              combinedUrip={fortune.combinedUrip}
              caturResult={fortune.caturResult}
              pancaResult={fortune.pancaResult}
            />

            <div>
              <button
                type="button"
                onClick={() => setShowSevenDays(!showSevenDays)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                {showSevenDays
                  ? "Tutup Detail 7 Hari"
                  : "Lihat 7 Hari Berikutnya"}
              </button>
            </div>

            {showSevenDays && (
              <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">
                  Keselarasan 7 Hari ke Depan
                </h2>
                <div className="space-y-2">
                  {sevenDays.map((d) => (
                    <div
                      key={d.date}
                      className={`flex flex-col items-start gap-1 text-sm px-3 py-2 rounded-lg border ${d.badgeColor}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {new Date(d.date + "T00:00:00").toLocaleDateString(
                            "id-ID",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </span>
                        <span>{d.saptawaraName}</span>
                        <span>{d.pancawaraName}</span>
                      </div>
                      <span className="font-semibold text-base">{d.label}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        <section className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <p className="text-sm text-yellow-800 font-bold">Disclaimer:</p>
          <ul className="text-sm text-yellow-800 text-left">
            <li className="my-2">
              - Perhitungan ini merupakan warisan budaya/tradisi
              (Wariga/Primbon) dan bersifat reflektif
            </li>
            <li>
              - Data nama dan tanggal lahir disimpan di memori lokal dan tidak
              diupload ke server
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
