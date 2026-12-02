/**
 * 찜 화면 상태 ↔ 주소(쿼리 문자열)
 *
 * 탭·카테고리 필터·품절 제외를 주소에 두면 상품 상세나 브랜드 화면에 갔다가 돌아와도, 새로 고쳐도 그대로다.
 *   /like?category=sofa&category=bed&soldOut=hide&sort=price_asc
 *   /like?tab=brand
 *
 * - 카테고리는 데이터(styleTypes)의 영어 id를 쓴다. 화면에서는 이름(소파·침대 …)으로 다룬다
 * - 기본값(상품 탭, 전체, 품절 포함, 최근 찜한 순)은 주소에 적지 않는다
 * - 모르는 값은 무시한다
 */
import { styleTypes } from "../../../data/index"
import { LikeSortKey, parseLikeSortKey } from "./likeSort"

export type LikeTab = "product" | "brand"

export interface LikeFilters {
  tab: LikeTab
  /** 고른 카테고리 이름 (목록 순서). 비어 있으면 "전체" */
  categories: string[]
  /** 품절 상품 빼기 */
  hideSoldOut: boolean
  sort: LikeSortKey
}

export const DEFAULT_LIKE_FILTERS: LikeFilters = { tab: "product", categories: [], hideSoldOut: false, sort: "recent" }

/** 카테고리를 모두 고르면 "전체"와 같으므로 비운다 (기존 화면 동작과 같음) */
const normalize = (names: string[]) => {
  const picked = styleTypes.filter((t) => names.includes(t.name)).map((t) => t.name)
  return picked.length === styleTypes.length ? [] : picked
}

/** 주소 → 상태 */
export function parseLikeParams(params: URLSearchParams): LikeFilters {
  const ids = params.getAll("category")
  return {
    tab: params.get("tab") === "brand" ? "brand" : "product",
    categories: normalize(styleTypes.filter((t) => ids.includes(t.id)).map((t) => t.name)),
    hideSoldOut: params.get("soldOut") === "hide",
    sort: parseLikeSortKey(params.get("sort")),
  }
}

/** 상태 → 주소 */
export function toLikeParams({ tab, categories, hideSoldOut, sort }: LikeFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (tab === "brand") params.set("tab", "brand")
  for (const t of styleTypes) if (normalize(categories).includes(t.name)) params.append("category", t.id)
  if (hideSoldOut) params.set("soldOut", "hide")
  if (sort !== "recent") params.set("sort", sort)
  return params
}

/** 카테고리 체크박스를 켜거나 끈 결과 (모두 고르면 "전체", 모두 끄면 "전체") */
export function toggleCategory(categories: string[], name: string, checked: boolean): string[] {
  const next = checked ? [...categories, name] : categories.filter((c) => c !== name)
  return normalize(next)
}
