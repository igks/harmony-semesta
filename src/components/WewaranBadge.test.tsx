import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { WewaranBadge } from "./WewaranBadge"

describe("P2-2: WewaranBadge", () => {
  it("renders saptawara name, pancawara name, and totalUrip", () => {
    render(<WewaranBadge saptawaraName="Kamis" pancawaraName="Wage" totalUrip={12} />)
    expect(screen.getByText("Kamis")).toBeInTheDocument()
    expect(screen.getByText("Wage")).toBeInTheDocument()
    expect(screen.getByText("12")).toBeInTheDocument()
  })
})