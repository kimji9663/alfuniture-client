/**
 * 상품 검색 (순수 함수)
 *
 * - 대상: 상품명·브랜드명·모델명
 * - 대소문자를 가리지 않고, 일부만 맞아도 찾는다 ("소파" → "원레인 4인용 소파")
 * - 띄어쓰기로 나눈 단어가 모두 들어 있어야 한다 ("원레인 소파" → 원레인의 소파만)
 * - 빈 검색어면 결과 없음 (전체 목록을 보여 주지 않는다)
 *
 * 최근 검색어·자동완성·초성 검색은 하지 않는다 (별도 기획 필요).
 */

export interface SearchableProduct {
  shopName: string
  modelName: string
  productName: string
}

/** 검색어 정리: 앞뒤 공백 제거, 연속 공백은 하나로 */
export const normalizeQuery = (q: string) => q.trim().replace(/\s+/g, " ")

export function searchProducts<T extends SearchableProduct>(products: T[], query: string): T[] {
  const terms = normalizeQuery(query).toLowerCase().split(" ").filter(Boolean)
  if (!terms.length) return []
  return products.filter((p) => {
    const haystack = `${p.productName} ${p.shopName} ${p.modelName}`.toLowerCase()
    return terms.every((t) => haystack.includes(t))
  })
}
