import React from "react"
import { act, renderHook } from "@testing-library/react"
import { BRAND_LIKES_KEY, useBrandLikes } from "./brandLikes"
import { LikesProvider } from "./likes"
import { brandKey, brandInfo } from "../data/products"

const setup = () => renderHook(() => useBrandLikes(), { wrapper: ({ children }) => <LikesProvider>{children}</LikesProvider> })

beforeEach(() => window.localStorage.clear())

describe("브랜드 키", () => {
  it("대소문자·띄어쓰기·' - Sofa' 차이는 같은 브랜드", () => {
    expect(new Set(["One Rain", "ONERAIN", "OneRain", "One rain"].map(brandKey))).toEqual(new Set(["onerain"]))
    expect(brandKey("James Lee - Sofa")).toBe(brandKey("James Lee"))
  })
  it("결정한 다른 철자: ALFDEN = ALFDN, Rerobiey = Aerobiey, Henredo ≠ Henredn", () => {
    expect(brandKey("ALFDEN")).toBe(brandKey("ALFDN"))
    expect(brandKey("Rerobiey")).toBe(brandKey("Aerobiey"))
    expect(brandKey("Henredo")).not.toBe(brandKey("Henredn"))
  })
  it("ALFDEN도 알프든 로고·이름 (예전과 같음)", () => {
    expect(brandInfo("ALFDEN")).toMatchObject({ name: "ALFDEN", description: "알프든" })
    expect(brandInfo("ALFDEN").image).toBe(brandInfo("ALFDN").image)
  })
})

describe("브랜드 찜 스토어", () => {
  it("첫 방문: 예전 브랜드 탭과 같은 4개 (최근 찜한 순)", () => {
    const { result } = setup()
    expect(result.current.items.map((b) => b.name)).toEqual(["James Lee", "ALFDN", "Aerobiey", "CLODS"])
    expect(result.current.isBrandLiked("ALFDEN")).toBe(true) // 같은 브랜드
  })
  it("찜하면 맨 앞에, 다른 표기로 눌러도 같은 브랜드로 해제", () => {
    const { result } = setup()
    act(() => result.current.toggleBrandLike("ONERAIN"))
    expect(result.current.items[0]).toMatchObject({ key: "onerain", name: "ONERAIN" })
    expect(result.current.isBrandLiked("One Rain")).toBe(true)
    act(() => result.current.toggleBrandLike("One Rain"))
    expect(result.current.isBrandLiked("ONERAIN")).toBe(false)
  })
  it("' - Sofa'는 이름에서 뺀다", () => {
    const { result } = setup()
    act(() => result.current.toggleBrandLike("James Lee - Sofa")) // 이미 찜한 브랜드 → 해제
    expect(result.current.isBrandLiked("James Lee")).toBe(false)
    act(() => result.current.toggleBrandLike("James Lee - Sofa"))
    expect(result.current.items[0].name).toBe("James Lee")
  })
  it("localStorage에 저장, 깨진 값이면 빈 목록", () => {
    const { result, unmount } = setup()
    act(() => result.current.toggleBrandLike("CLODS"))
    const saved = JSON.parse(window.localStorage.getItem(BRAND_LIKES_KEY) ?? "[]")
    expect(saved.map((b: { key: string }) => b.key)).not.toContain("clods")
    unmount()
    window.localStorage.setItem(BRAND_LIKES_KEY, "{oops")
    expect(setup().result.current.items).toEqual([])
  })
  it("Provider 밖에서 쓰면 오류", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {})
    const silence = (e: ErrorEvent) => e.preventDefault()
    window.addEventListener("error", silence)
    expect(() => renderHook(() => useBrandLikes())).toThrow(/LikesProvider/)
    window.removeEventListener("error", silence)
    spy.mockRestore()
  })
})
