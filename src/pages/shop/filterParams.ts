/**
 * 상품 목록 필터 ↔ 주소(쿼리 문자열)
 *
 * 필터를 주소에 두면 상품 상세에 갔다가 돌아와도, 새로 고쳐도, 링크를 공유해도 같은 목록이 보인다.
 *   /shop?color=레드&color=옐로우&material=가죽/인조가죽&min=200000&max=1500000&sort=price_asc
 *
 * - 키는 영어(짧고 바뀌지 않음), 값은 데이터의 옵션 이름 그대로
 * - 옵션 이름에 쉼표가 있어서("패턴, 그라데이션") 쉼표로 잇지 않고 같은 키를 반복한다
 * - 모르는 키·없는 옵션·숫자가 아닌 가격은 무시한다 (잘못된 주소로 들어와도 화면이 깨지지 않게)
 */
import { FilterOption, FilterTypes } from "./Filters/filters"
import { PriceRange } from "./filterProducts"
import { SortKey, parseSortKey } from "./sortProducts"

/** 필터 분류 → 주소 키 (가격은 min·max) */
export const FILTER_PARAM_KEYS: Record<string, string> = {
  원목: "wood",
  컬러: "color",
  재질: "material",
  스타일: "style",
}

/** 분류별로 고른 옵션 (필터 서랍이 쓰는 형태. 옵션은 FilterTypes의 객체 그대로) */
export type FilterOptionsState = typeof FilterTypes

export interface ShopFilters {
  options: FilterOptionsState
  price: PriceRange
  /** 정렬 (없으면 기본순) */
  sort?: SortKey
}

const toPositiveInt = (value: string | null): number | null => {
  if (value === null || !/^[0-9]+$/.test(value)) return null
  const n = Number(value)
  return n > 0 ? n : null
}

/** 주소 → 필터 */
export function parseFilterParams(params: URLSearchParams): ShopFilters {
  const options: FilterOptionsState = {}
  for (const [type, key] of Object.entries(FILTER_PARAM_KEYS)) {
    const names = params.getAll(key)
    // 필터 서랍은 객체가 같은지로 선택 상태를 판단하므로 FilterTypes의 원래 객체로 찾는다 (순서는 목록 순서)
    const picked = (FilterTypes[type] ?? []).filter((o) => names.includes(o.name))
    if (picked.length) options[type] = picked
  }
  const price: PriceRange = {}
  const min = toPositiveInt(params.get("min"))
  const max = toPositiveInt(params.get("max"))
  if (min) price.min = min
  if (max) price.max = max
  const sort = parseSortKey(params.get("sort"))
  return sort === "default" ? { options, price } : { options, price, sort }
}

/** 필터 → 주소 (아무것도 고르지 않으면 빈 쿼리) */
export function toFilterParams({ options, price, sort }: ShopFilters): URLSearchParams {
  const params = new URLSearchParams()
  for (const [type, key] of Object.entries(FILTER_PARAM_KEYS)) {
    for (const option of (options[type] ?? []) as FilterOption[]) params.append(key, option.name)
  }
  if (price.min && price.min > 0) params.set("min", String(Math.floor(price.min)))
  if (price.max && price.max > 0) params.set("max", String(Math.floor(price.max)))
  if (sort && sort !== "default") params.set("sort", sort)
  return params
}
