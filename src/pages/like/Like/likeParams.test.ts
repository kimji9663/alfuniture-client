import { styleTypes } from "../../../data/index"
import { DEFAULT_LIKE_FILTERS, parseLikeParams, toLikeParams, toggleCategory } from "./likeParams"

const ALL_NAMES = styleTypes.map((t) => t.name)

describe("찜 화면 상태 → 주소", () => {
  it("기본값(상품 탭·전체·품절 포함)은 빈 쿼리", () => {
    expect(toLikeParams(DEFAULT_LIKE_FILTERS).toString()).toBe("")
  })

  it("카테고리는 영어 id로, 목록 순서대로", () => {
    const params = toLikeParams({ tab: "product", categories: ["침대", "소파"], hideSoldOut: true, sort: "recent" })
    expect(params.getAll("category")).toEqual(["sofa", "bed"])
    expect(params.get("soldOut")).toBe("hide")
    expect(params.has("tab")).toBe(false)
  })

  it("브랜드 탭만 적는다", () => {
    expect(toLikeParams({ ...DEFAULT_LIKE_FILTERS, tab: "brand" }).toString()).toBe("tab=brand")
  })

  it("카테고리를 모두 고르면 전체와 같아서 적지 않는다", () => {
    expect(toLikeParams({ ...DEFAULT_LIKE_FILTERS, categories: ALL_NAMES }).getAll("category")).toEqual([])
  })
})

describe("주소 → 찜 화면 상태", () => {
  it("id를 이름으로, 목록 순서대로", () => {
    expect(parseLikeParams(new URLSearchParams("category=bed&category=sofa&soldOut=hide&tab=brand"))).toEqual({
      tab: "brand",
      categories: ["소파", "침대"],
      hideSoldOut: true,
      sort: "recent",
    })
  })

  it("모르는 값은 무시 (없는 카테고리, 다른 탭·품절 값)", () => {
    expect(parseLikeParams(new URLSearchParams("category=spaceship&tab=other&soldOut=yes"))).toEqual(DEFAULT_LIKE_FILTERS)
  })

  it("모든 카테고리가 주소에 있으면 전체", () => {
    const params = new URLSearchParams(styleTypes.map((t) => `category=${t.id}`).join("&"))
    expect(parseLikeParams(params).categories).toEqual([])
  })

  it("왕복해도 같다", () => {
    const f = { tab: "brand" as const, categories: ["테이블", "조명"], hideSoldOut: true, sort: "oldest" as const }
    expect(parseLikeParams(toLikeParams(f))).toEqual({ ...f, categories: ["테이블", "조명"].sort((a, b) => ALL_NAMES.indexOf(a) - ALL_NAMES.indexOf(b)) })
  })
})

describe("카테고리 체크박스 (기존 화면 동작과 같게)", () => {
  it("전체 상태에서 하나를 켜면 그것만", () => {
    expect(toggleCategory([], "소파", true)).toEqual(["소파"])
  })
  it("마지막 하나를 끄면 전체", () => {
    expect(toggleCategory(["소파"], "소파", false)).toEqual([])
  })
  it("모두 켜면 전체로 돌아간다", () => {
    const allButLast = ALL_NAMES.slice(0, -1)
    expect(toggleCategory(allButLast, ALL_NAMES[ALL_NAMES.length - 1], true)).toEqual([])
  })
})

describe("찜 목록 정렬도 주소에", () => {
  it("최근 찜한 순은 적지 않고, 나머지는 sort=", () => {
    expect(toLikeParams({ ...DEFAULT_LIKE_FILTERS, sort: "recent" }).toString()).toBe("")
    expect(toLikeParams({ ...DEFAULT_LIKE_FILTERS, sort: "price_desc" }).get("sort")).toBe("price_desc")
  })
  it("읽기: 모르는 값은 최근 찜한 순", () => {
    expect(parseLikeParams(new URLSearchParams("sort=oldest")).sort).toBe("oldest")
    expect(parseLikeParams(new URLSearchParams("sort=popular")).sort).toBe("recent")
  })
})
