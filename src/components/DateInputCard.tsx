import { useState, useEffect } from "react"

export interface DateInputCardProps {
  onChange: (name: string, birthDate: string) => void
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"]

function formatDate(dateStr: string): string {
  if (!dateStr) return ""
  const [y, m, d] = dateStr.split("-")
  return `${d} ${MONTHS[Number(m) - 1]} ${y}`
}

export function DateInputCard({ onChange }: DateInputCardProps) {
  const [name, setName] = useState<string>("")
  const [birthDate, setBirthDate] = useState<string>("")
  const [saved, setSaved] = useState<boolean>(false)

  useEffect(() => {
    const storedName = localStorage.getItem("wewaran_name")
    const storedBirthDate = localStorage.getItem("wewaran_birthDate")
    if (storedName && storedBirthDate) {
      setName(storedName)
      setBirthDate(storedBirthDate)
      setSaved(true)
      onChange(storedName, storedBirthDate)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem("wewaran_name", name)
    localStorage.setItem("wewaran_birthDate", birthDate)
    setSaved(true)
    onChange(name, birthDate)
  }

  const handleReset = () => {
    localStorage.removeItem("wewaran_name")
    localStorage.removeItem("wewaran_birthDate")
    setName("")
    setBirthDate("")
    setSaved(false)
    onChange("", "")
  }

  if (saved) {
    return (
      <div className="space-y-4">
        <p className="text-gray-800 font-medium">{name} - {formatDate(birthDate)}</p>
        <button
          type="button"
          onClick={handleReset}
          className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Reset
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2">Nama</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label htmlFor="birthDate" className="block text-sm font-medium mb-2">Tanggal Lahir</label>
        <input
          id="birthDate"
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Simpan & Lanjutkan
      </button>
    </form>
  )
}
