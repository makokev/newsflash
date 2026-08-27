import { describe, expect, it } from "vitest"

import { isToday } from "./is-today"

describe("isToday", () => {
  const now = new Date(2026, 7, 27, 12, 0, 0)

  it("returns true for a date on the same calendar day", () => {
    expect(isToday(new Date(2026, 7, 27, 23, 30, 0), now)).toBe(true)
  })

  it("returns true at the start of the same calendar day", () => {
    expect(isToday(new Date(2026, 7, 27, 0, 0, 0), now)).toBe(true)
  })

  it("returns false for a date on the previous day", () => {
    expect(isToday(new Date(2026, 7, 26, 12, 0, 0), now)).toBe(false)
  })

  it("returns false for the same day in a different month", () => {
    expect(isToday(new Date(2026, 6, 27, 12, 0, 0), now)).toBe(false)
  })

  it("returns false for the same day in a different year", () => {
    expect(isToday(new Date(2025, 7, 27, 12, 0, 0), now)).toBe(false)
  })

  it("defaults the reference point to the current date", () => {
    expect(isToday(new Date())).toBe(true)
  })
})
