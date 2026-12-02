import { PRODUCTS } from "../../data/products"
import { normalizeQuery, searchProducts } from "./searchProducts"

const names = (q: string) => searchProducts(PRODUCTS, q).map((p) => p.productName)

describe("상품 검색", () => {
  it("상품명 일부로 찾는다", () => {
    expect(names("소파")).toContain("원레인 4인용 소파")
    expect(names("소파").every((n) => n.includes("소파"))).toBe(true)
  })
  it("브랜드명, 대소문자 무시: 데이터의 여러 표기(One Rain·ONERAIN·OneRain)를 모두 찾는다", () => {
    const r = searchProducts(PRODUCTS, "one rain")
    expect(new Set(r.map((p) => p.shopName))).toEqual(new Set(["One Rain", "ONERAIN", "OneRain"]))
    expect(searchProducts(PRODUCTS, "ONE RAIN")).toEqual(r)
  })
  it("모델명으로 찾는다", () => {
    expect(names("OR-205")).toContain("원레인 4인용 소파")
  })
  it("띄어쓴 단어가 모두 있어야 한다", () => {
    const r = searchProducts(PRODUCTS, "원레인 소파")
    expect(r.map((p) => p.productName)).toContain("원레인 4인용 소파")
    expect(r.every((p) => `${p.productName} ${p.shopName}`.includes("원레인"))).toBe(true)
  })
  it("빈 검색어·공백뿐이면 결과 없음", () => {
    expect(searchProducts(PRODUCTS, "")).toEqual([])
    expect(searchProducts(PRODUCTS, "   ")).toEqual([])
  })
  it("맞는 상품이 없으면 빈 결과", () => {
    expect(searchProducts(PRODUCTS, "우주선")).toEqual([])
  })
  it("검색어 정리: 앞뒤·연속 공백", () => {
    expect(normalizeQuery("  원레인   소파 ")).toBe("원레인 소파")
  })
})
