import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { ResultCard } from "./ResultCard"

describe("P2-3: ResultCard", () => {
  it("renders Siklus 4 and Siklus 5 with correct labels, summaries, and messages", () => {
    const caturResult = {
      remainder: 1,
      label: "Guru",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      summary: "Kebijaksanaan, Belajar & Rencana",
      message: "Hari ini sangat mendukung untuk belajar hal baru.",
    }
    const pancaResult = {
      remainder: 2,
      label: "Lungguh",
      badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
      summary: "Kedudukan, Karier & Kepercayaan",
      message: "Sangat baik untuk urusan pekerjaan.",
    }

    render(
      <ResultCard
        userName="Budi"
        combinedUrip={12}
        caturResult={caturResult}
        pancaResult={pancaResult}
      />
    )

    expect(screen.getByText(/Siklus 4 \(Guru – Ratu – Lara – Pati\)/i)).toBeInTheDocument()
    expect(screen.getByText(/Siklus 5 \(Sri – Lungguh – Gedhong – Loro – Pati\)/i)).toBeInTheDocument()
    expect(screen.getByText("Guru")).toBeInTheDocument()
    expect(screen.getByText("Lungguh")).toBeInTheDocument()
    expect(document.body.textContent).toContain("Hi, Budi keselarasan semestamu hari ini adalah Guru.")
  })
})