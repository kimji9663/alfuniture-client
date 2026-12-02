import { parseSortKey, sortLabel, sortProducts } from "./sortProducts"

const items = [
  { name: "A", price: 300 },
  { name: "미정1", price: 0 },
  { name: "B", price: 100 },
  { name: "C", price: 300 },
  { name: "미정2", price: 0 },
  { name: "D", price: 200 },
]
const names = (list: { name: string }[]) => list.map((p) => p.name)

describe("상품 정렬", () => {
  it("기본순: 데이터 순서 그대로 (같은 배열)", () => {
    expect(sortProducts(items, "default")).toBe(items)
  })
  it("낮은 가격순: 같은 가격은 원래 순서, 가격 미정은 맨 뒤", () => {
    expect(names(sortProducts(items, "price_asc"))).toEqual(["B", "D", "A", "C", "미정1", "미정2"])
  })
  it("높은 가격순: 같은 가격은 원래 순서, 가격 미정은 맨 뒤", () => {
    expect(names(sortProducts(items, "price_desc"))).toEqual(["A", "C", "D", "B", "미정1", "미정2"])
  })
  it("원래 배열을 바꾸지 않는다", () => {
    const copy = [...items]
    sortProducts(items, "price_asc")
    expect(items).toEqual(copy)
  })
  it("주소 값: 모르는 값은 기본순, 이름 표시", () => {
    expect(parseSortKey("price_asc")).toBe("price_asc")
    expect(parseSortKey("popular")).toBe("default")
    expect(parseSortKey(null)).toBe("default")
    expect(sortLabel("price_desc")).toBe("높은 가격순")
  })
})
