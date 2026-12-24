import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import App from "./App"

describe("P2-4/P2-5: App", () => {
  it("renders App without error", () => {
    const { container } = render(<App />)
    expect(container).toBeInTheDocument()
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument()
  })
})