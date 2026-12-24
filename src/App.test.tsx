import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import App from "./App"

describe("P2-4/P2-5: App", () => {
  it("renders App without error", () => {
    const { container } = render(<App />)
    expect(container).toBeInTheDocument()
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument()
  })

  it("renders 7-day calendar comparison list", () => {
    render(<App />)
    const button = screen.getByRole("button", { name: /Kalender 7 Hari/i })
    fireEvent.click(button)
    expect(screen.getAllByText(/\d{4}-\d{2}-\d{2}/g).length).toBe(7)
  })

  it("renders cultural heritage disclaimer", () => {
    render(<App />)
    expect(screen.getByText(/Wariga/i)).toBeInTheDocument()
    expect(screen.getByText(/Primbon/i)).toBeInTheDocument()
  })
})
