import { FilterTypes } from "./Filters/filters"
import { parseFilterParams, toFilterParams } from "./filterParams"

const opt = (type: string, name: string) => FilterTypes[type]!.find((o) => o.name === name)!

describe("필터 → 주소", () => {
  it("영어 키 + 옵션 이름, 같은 키 반복, 가격은 min·max", () => {
    const params = toFilterParams({
      options: { 컬러: [opt("컬러", "레드"), opt("컬러", "옐로우")], 재질: [opt("재질", "가죽/인조가죽")] },
      price: { min: 200000, max: 1500000 },
    })
    expect(params.getAll("color")).toEqual(["레드", "옐로우"])
    expect(params.getAll("material")).toEqual(["가죽/인조가죽"])
    expect(params.get("min")).toBe("200000")
    expect(params.get("max")).toBe("1500000")
  })

  it("쉼표가 든 옵션 이름도 한 값으로", () => {
    const params = toFilterParams({ options: { 컬러: [opt("컬러", "패턴, 그라데이션")] }, price: {} })
    expect(params.getAll("color")).toEqual(["패턴, 그라데이션"])
  })

  it("아무것도 고르지 않으면 빈 쿼리 (빈 배열·0·null 가격 포함)", () => {
    expect(toFilterParams({ options: {}, price: {} }).toString()).toBe("")
    expect(toFilterParams({ options: { 컬러: [] }, price: { min: 0, max: null } }).toString()).toBe("")
  })
})

describe("주소 → 필터", () => {
  it("FilterTypes의 원래 객체로 돌려준다 (필터 서랍이 객체가 같은지로 선택 상태를 판단)", () => {
    const { options } = parseFilterParams(new URLSearchParams("color=옐로우&color=레드"))
    expect(options["컬러"]).toEqual([opt("컬러", "레드"), opt("컬러", "옐로우")]) // 목록 순서
    expect(options["컬러"]![0]).toBe(opt("컬러", "레드"))
  })

  it("모르는 키·없는 옵션·숫자가 아닌 가격은 무시", () => {
    const { options, price } = parseFilterParams(new URLSearchParams("color=없는색&size=L&min=abc&max=-5&style=모던"))
    expect(options).toEqual({ 스타일: [opt("스타일", "모던")] })
    expect(price).toEqual({})
  })

  it("가격은 양의 정수만", () => {
    expect(parseFilterParams(new URLSearchParams("min=0&max=1500000")).price).toEqual({ max: 1500000 })
    expect(parseFilterParams(new URLSearchParams("min=1.5")).price).toEqual({})
  })

  it("왕복해도 같다", () => {
    const filters = {
      options: { 원목: [opt("원목", "월넛")], 컬러: [opt("컬러", "패턴, 그라데이션")], 스타일: [opt("스타일", "북유럽")] },
      price: { min: 100000 },
    }
    expect(parseFilterParams(toFilterParams(filters))).toEqual(filters)
  })

  it("실제 주소 문자열(인코딩된 한글)도 읽는다", () => {
    const url = new URL("http://localhost/shop?" + toFilterParams({ options: { 재질: [opt("재질", "가죽/인조가죽")] }, price: {} }).toString())
    expect(url.search).toContain("material=")
    expect(parseFilterParams(url.searchParams).options["재질"]).toEqual([opt("재질", "가죽/인조가죽")])
  })
})

describe("정렬도 주소에", () => {
  it("기본순은 적지 않고, 나머지는 sort=", () => {
    expect(toFilterParams({ options: {}, price: {}, sort: "default" }).toString()).toBe("")
    expect(toFilterParams({ options: {}, price: {}, sort: "price_asc" }).get("sort")).toBe("price_asc")
  })
  it("읽기: 모르는 값·기본순이면 sort 없음", () => {
    expect(parseFilterParams(new URLSearchParams("sort=price_desc")).sort).toBe("price_desc")
    expect(parseFilterParams(new URLSearchParams("sort=popular")).sort).toBeUndefined()
  })
  it("필터와 함께 왕복", () => {
    const f = { options: { 컬러: [opt("컬러", "레드")] }, price: { max: 1000000 }, sort: "price_asc" as const }
    expect(parseFilterParams(toFilterParams(f))).toEqual(f)
  })
})
