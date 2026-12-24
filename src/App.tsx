import { useMemo, useState } from 'react'
import { DateInputCard } from './components/DateInputCard'
import { WewaranBadge } from './components/WewaranBadge'
import { ResultCard } from './components/ResultCard'
import { calculateFortune, getTodayDateString } from './utils/wewaranCalc'

export default function App() {
  const [name, setName] = useState("")
  const [birthDate, setBirthDate] = useState("")

  const todayStr = useMemo(() => getTodayDateString(), [])
  const fortune = useMemo(
    () => (birthDate ? calculateFortune(birthDate, todayStr) : null),
    [birthDate, todayStr],
  )

  const handleDateChange = (n: string, bd: string) => {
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
        <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Data Diri</h2>
          <DateInputCard
            onChange={handleDateChange}
          />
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
      </main>
    </div>
  )
}
