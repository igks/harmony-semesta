import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { DateInputCard } from "./DateInputCard"

describe("P2-1: DateInputCard", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it("renders name input (type=text) and birth date input (type=date)", () => {
    render(<DateInputCard onChange={() => {}} />)
    const nameInput = screen.getByLabelText(/Nama/i) as HTMLInputElement
    const dateInput = screen.getByLabelText(/Tanggal Lahir/i) as HTMLInputElement
    expect(nameInput).toBeInTheDocument()
    expect(nameInput.type).toBe("text")
    expect(dateInput).toBeInTheDocument()
    expect(dateInput.type).toBe("date")
  })

  it("hydrates values from localStorage on mount", () => {
    localStorage.setItem("wewaran_name", "Budi")
    localStorage.setItem("wewaran_birthDate", "1990-05-20")
    render(<DateInputCard onChange={() => {}} />)
    expect((screen.getByLabelText(/Nama/i) as HTMLInputElement).value).toBe("Budi")
    expect((screen.getByLabelText(/Tanggal Lahir/i) as HTMLInputElement).value).toBe("1990-05-20")
  })

  it("emits name and birthDate to parent on submit", () => {
    const onChange = vi.fn()
    render(<DateInputCard onChange={onChange} />)
    fireEvent.change(screen.getByLabelText(/Nama/i), { target: { value: "Siti" } })
    fireEvent.change(screen.getByLabelText(/Tanggal Lahir/i), { target: { value: "1985-10-10" } })
    fireEvent.submit(screen.getByRole("button", { name: /Simpan & Lanjutkan/i }))
    expect(onChange).toHaveBeenCalledWith("Siti", "1985-10-10")
  })
})