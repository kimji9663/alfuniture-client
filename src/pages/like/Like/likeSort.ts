/**
 * 찜 목록 정렬 (순수 함수)
 *
 * 찜 스토어(src/store/likes.tsx)는 최근에 찜한 것부터 돌려준다. 그 순서를 기준으로
 * - 최근 찜한 순: 그대로 (기본)
 * - 오래된 순: 거꾸로
 * - 낮은·높은 가격순: 상품 목록과 같은 규칙 (같은 가격은 최근 찜한 순, 가격 미정은 맨 뒤)
 */
import { sortProducts } from "../../shop/sortProducts"

export type LikeSortKey = "recent" | "oldest" | "price_asc" | "price_desc"

export const LIKE_SORT_OPTIONS: { key: LikeSortKey; label: string }[] = [
  { key: "recent", label: "최근 찜한 순" },
  { key: "oldest", label: "오래된 순" },
  { key: "price_asc", label: "낮은 가격순" },
  { key: "price_desc", label: "높은 가격순" },
]

/** 주소의 sort 값 → 정렬 기준 (모르는 값은 최근 찜한 순) */
export const parseLikeSortKey = (value: string | null): LikeSortKey =>
  LIKE_SORT_OPTIONS.some((o) => o.key === value) ? (value as LikeSortKey) : "recent"

/** items는 최근 찜한 순이어야 한다 (스토어가 주는 순서) */
export function sortLiked<T extends { price: number }>(items: T[], key: LikeSortKey): T[] {
  if (key === "recent") return items
  if (key === "oldest") return [...items].reverse()
  return sortProducts(items, key)
}
