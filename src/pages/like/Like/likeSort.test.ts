import { LIKE_SORT_OPTIONS, parseLikeSortKey, sortLiked } from "./likeSort"

// 스토어가 주는 순서 = 최근 찜한 순
const recentFirst = [
  { name: "최근", price: 300 },
  { name: "미정", price: 0 },
  { name: "중간", price: 100 },
  { name: "같은값", price: 300 },
  { name: "처음", price: 200 },
]
const names = (list: { name: string }[]) => list.map((p) => p.name)

describe("찜 목록 정렬", () => {
  it("메뉴: 최근 찜한 순이 맨 위(기본)", () => {
    expect(LIKE_SORT_OPTIONS.map((o) => o.label)).toEqual(["최근 찜한 순", "오래된 순", "낮은 가격순", "높은 가격순"])
  })
  it("최근 찜한 순: 그대로", () => {
    expect(sortLiked(recentFirst, "recent")).toBe(recentFirst)
  })
  it("오래된 순: 거꾸로, 원래 배열은 그대로", () => {
    expect(names(sortLiked(recentFirst, "oldest"))).toEqual(["처음", "같은값", "중간", "미정", "최근"])
    expect(names(recentFirst)[0]).toBe("최근")
  })
  it("가격순: 같은 가격은 최근 찜한 순, 가격 미정은 맨 뒤", () => {
    expect(names(sortLiked(recentFirst, "price_asc"))).toEqual(["중간", "처음", "최근", "같은값", "미정"])
    expect(names(sortLiked(recentFirst, "price_desc"))).toEqual(["최근", "같은값", "처음", "중간", "미정"])
  })
  it("모르는 값은 최근 찜한 순", () => {
    expect(parseLikeSortKey("price_asc")).toBe("price_asc")
    expect(parseLikeSortKey("x")).toBe("recent")
    expect(parseLikeSortKey(null)).toBe("recent")
  })
})
