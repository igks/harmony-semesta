import { describe, expect, it } from "vitest";

import { mod, calculateWewaran } from "./wewaranCalc";
import { PANCAWARA, SAPTAWARA } from "../constants/wewaran";

describe("P1-2: constants", () => {
  it("SAPTAWARA[4] is Kamis with urip 8", () => {
    expect(SAPTAWARA[4].name).toBe("Kamis");
    expect(SAPTAWARA[4].urip).toBe(8);
  });
  it("PANCAWARA[3] is Wage with urip 4", () => {
    expect(PANCAWARA[3].name).toBe("Wage");
    expect(PANCAWARA[3].urip).toBe(4);
  });
});

describe("P1-3: calculateWewaran", () => {
  it("1970-01-01 = Kamis / Wage", () => {
    expect(calculateWewaran("1970-01-01").saptawara.name).toBe("Kamis");
    expect(calculateWewaran("1970-01-01").pancawara.name).toBe("Wage");
  });
  it("1945-08-17 = Jumat / Legi", () => {
    expect(calculateWewaran("1945-08-17").saptawara.name).toBe("Jumat");
    expect(calculateWewaran("1945-08-17").pancawara.name).toBe("Legi");
  });
});

describe("P1-3: mod helper", () => {
  it("handles negative diffs correctly", () => {
    expect(mod(-1, 7)).toBe(6);
  });
});
