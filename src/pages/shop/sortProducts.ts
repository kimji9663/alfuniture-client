/**
 * 상품 정렬 (순수 함수)
 *
 * - 기본순: 데이터 순서 그대로
 * - 낮은 가격순 / 높은 가격순: 가격이 같으면 데이터 순서 유지 (안정 정렬)
 * - 가격이 없는 상품("가격 미정", price 0)은 어느 정렬이든 맨 뒤
 *
 * 인기순·최신순은 목업 데이터에 값이 없어서(찜 수가 모두 같음, 등록일 없음) 넣지 않았다.
 * 데이터가 생기면 SORT_OPTIONS와 compare에 추가하면 된다.
 */

export type SortKey = "default" | "price_asc" | "price_desc"

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "default", label: "기본순" },
  { key: "price_asc", label: "낮은 가격순" },
  { key: "price_desc", label: "높은 가격순" },
]

export const sortLabel = (key: SortKey) => SORT_OPTIONS.find((o) => o.key === key)?.label ?? "기본순"

/** 주소의 sort 값 → 정렬 기준 (모르는 값은 기본순) */
export const parseSortKey = (value: string | null): SortKey =>
  SORT_OPTIONS.some((o) => o.key === value) ? (value as SortKey) : "default"

const hasPrice = (p: { price: number }) => Number.isFinite(p.price) && p.price > 0

export function sortProducts<T extends { price: number }>(products: T[], key: SortKey): T[] {
  if (key === "default") return products
  const dir = key === "price_asc" ? 1 : -1
  return products
    .map((p, i) => ({ p, i }))
    .sort((a, b) => {
      const pa = hasPrice(a.p), pb = hasPrice(b.p)
      if (pa !== pb) return pa ? -1 : 1 // 가격 없는 상품은 뒤로
      if (pa && a.p.price !== b.p.price) return (a.p.price - b.p.price) * dir
      return a.i - b.i
    })
    .map(({ p }) => p)
}
