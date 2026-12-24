import { useMemo, useState } from 'react'
import { DateInputCard } from './components/DateInputCard'
import { WewaranBadge } from './components/WewaranBadge'
import { ResultCard } from './components/ResultCard'
import { calculateFortune, calculateWewaran, getTodayDateString } from './utils/wewaranCalc'

export default function App() {
  const [name, setName] = useState("")
  const [birthDate, setBirthDate] = useState("")
  const [showSevenDays, setShowSevenDays] = useState(false)

  const todayStr = useMemo(() => getTodayDateString(), [])
  const fortune = useMemo(
    () => (birthDate ? calculateFortune(birthDate, todayStr) : null),
    [birthDate, todayStr],
  )

  const sevenDays = useMemo(() => {
    const days: Array<{ date: string; saptawaraName: string; pancawaraName: string; urip: number; best: boolean }> = []
    const base = new Date()
    for (let i = 0; i < 7; i++) {
      const d = new Date(base)
      d.setDate(d.getDate() + i)
      const y = d.getFullYear()
      const m = String(d.getMonth() + 1).padStart(2, "0")
      const dd = String(d.getDate()).padStart(2, "0")
      const dateStr = `${y}-${m}-${dd}`
      const info = calculateWewaran(dateStr)
      days.push({ date: dateStr, saptawaraName: info.saptawara.name, pancawaraName: info.pancawara.name, urip: info.totalUrip, best: false })
    }
    const maxUrip = Math.max(...days.map(d => d.urip))
    days.forEach(d => { d.best = d.urip === maxUrip })
    return days
  }, [])

  function handleDateChange(n: string, bd: string) {
    setName(n)
    setBirthDate(bd)
    localStorage.setItem("wewaran_name", n)
    localStorage.setItem("wewaran_birthDate", bd)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white py-6 text-center">
        <h1 className="text-2xl font-bold">Wewaran</h1>
        <p className="text-blue-100">Hitung Wewaran & Kecenderungan Hari Ini</p>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <div>
          <button
            type="button"
            onClick={() => setShowSevenDays(!showSevenDays)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {showSevenDays ? "Tutup Kalender 7 Hari" : "Kalender 7 Hari"}
          </button>
        </div>
        <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Data Diri</h2>
          <DateInputCard
            onChange={handleDateChange}
          />
        </section>

        {showSevenDays && (
          <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Kalender 7 Hari ke Depan</h2>
            <div className="space-y-2">
              {sevenDays.map(d => (
                <div key={d.date} className="flex items-center gap-3 text-sm text-gray-800">
                  <span>{d.date}</span>
                  <span>{d.saptawaraName}</span>
                  <span>{d.pancawaraName}</span>
                  <span>Urip: {d.urip}</span>
                  {d.best && <span>Hari Terbaik</span>}
                </div>
              ))}
            </div>
          </section>
        )}

        {fortune && (
          <>
            <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">Ringkasan Urip</h2>
              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Tanggal Lahir</p>
                  <WewaranBadge
                    saptawaraName={fortune.birthInfo.saptawara.name}
                    pancawaraName={fortune.birthInfo.pancawara.name}
                    totalUrip={fortune.birthInfo.totalUrip}
                  />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Hari Ini ({todayStr})</p>
                  <WewaranBadge
                    saptawaraName={fortune.targetInfo.saptawara.name}
                    pancawaraName={fortune.targetInfo.pancawara.name}
                    totalUrip={fortune.targetInfo.totalUrip}
                  />
                </div>
                <p className="text-sm text-gray-700">
                  Total Urip Gabungan = {fortune.birthInfo.totalUrip} + {fortune.targetInfo.totalUrip} = {fortune.combinedUrip}
                </p>
              </div>
            </section>

            <ResultCard
              userName={name}
              combinedUrip={fortune.combinedUrip}
              caturResult={fortune.caturResult}
              pancaResult={fortune.pancaResult}
            />
          </>
        )}

        <section className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <p className="text-sm text-yellow-800">
            Disclaimer: Perhitungan ini merupakan warisan budaya/tradisi (Wariga/Primbon) dan bersifat reflektif.
          </p>
        </section>
      </main>
    </div>
  )
}
