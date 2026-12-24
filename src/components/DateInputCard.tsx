import { useState, useEffect } from "react"

export interface DateInputCardProps {
  onChange: (name: string, birthDate: string) => void
}

export function DateInputCard({ onChange }: DateInputCardProps) {
  const [name, setName] = useState<string>("")
  const [birthDate, setBirthDate] = useState<string>("")

  useEffect(() => {
    const storedName = localStorage.getItem("wewaran_name")
    const storedBirthDate = localStorage.getItem("wewaran_birthDate")
    if (storedName) setName(storedName)
    if (storedBirthDate) setBirthDate(storedBirthDate)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onChange(name, birthDate)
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