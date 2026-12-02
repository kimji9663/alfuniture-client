import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react"
import { brandKey } from "../data/products"

/**
 * 브랜드 찜 전역 상태 (상품 찜 src/store/likes.tsx와 같은 방식)
 * - 상품 상세의 브랜드 버튼, 작가 프로필, 찜 목록의 브랜드 탭이 같은 상태를 본다.
 * - 브랜드는 brandKey로 구분한다 ("One Rain"·"ONERAIN" → 같은 브랜드).
 * - localStorage에 저장하고 다른 탭과 동기화한다. 로고는 저장하지 않고 brandInfo로 찾는다.
 * - LikesProvider 안에서 함께 제공된다 (따로 감쌀 필요 없음).
 */

export interface LikedBrand {
  key: string
  /** 화면에 보여 줄 이름 (처음 찜할 때의 표기) */
  name: string
  /** 찜한 시각 (최근 찜한 순 정렬용) */
  likedAt: number
}

/** 처음 방문했을 때 찜 브랜드 (기존 찜 목록 브랜드 탭과 같은 4개, 배열 순서 = 최근 찜한 순) */
const SEED_TIME = Date.UTC(2023, 11, 1)
const SEED: LikedBrand[] = ["James Lee", "ALFDN", "Aerobiey", "CLODS"].map((name, i) => ({
  key: brandKey(name),
  name,
  likedAt: SEED_TIME - i,
}))

export const BRAND_LIKES_KEY = "alfuniture:liked-brands:v1"

type Action =
  | { type: "toggle"; name: string; at: number }
  | { type: "replace"; items: LikedBrand[] }

function reducer(items: LikedBrand[], action: Action): LikedBrand[] {
  switch (action.type) {
    case "toggle": {
      const key = brandKey(action.name)
      if (items.some((i) => i.key === key)) return items.filter((i) => i.key !== key)
      return [{ key, name: action.name.split(" - ")[0].trim(), likedAt: action.at }, ...items]
    }
    case "replace":
      return action.items
  }
}

const isLikedBrand = (value: unknown): value is LikedBrand => {
  if (typeof value !== "object" || value === null) return false
  const v = value as Record<string, unknown>
  return typeof v.key === "string" && typeof v.name === "string" && typeof v.likedAt === "number"
}

/** 저장된 찜 브랜드를 읽는다. 저장된 적이 없으면 예시, 깨진 값이면 빈 목록 */
function load(): LikedBrand[] {
  let raw: string | null
  try {
    raw = window.localStorage.getItem(BRAND_LIKES_KEY)
  } catch {
    return SEED
  }
  if (raw === null) return SEED
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isLikedBrand) : []
  } catch {
    return []
  }
}

interface BrandLikesContextValue {
  /** 최근 찜한 순 */
  items: LikedBrand[]
  isBrandLiked: (shopName: string) => boolean
  toggleBrandLike: (shopName: string) => void
}

const BrandLikesContext = createContext<BrandLikesContextValue | null>(null)

export const BrandLikesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, dispatch] = useReducer(reducer, undefined, load)

  useEffect(() => {
    try {
      window.localStorage.setItem(BRAND_LIKES_KEY, JSON.stringify(items))
    } catch {
      // 저장소를 쓸 수 없는 환경에서는 메모리에만 유지
    }
  }, [items])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === BRAND_LIKES_KEY) dispatch({ type: "replace", items: load() })
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const value = useMemo<BrandLikesContextValue>(() => {
    const keys = new Set(items.map((i) => i.key))
    return {
      items: [...items].sort((a, b) => b.likedAt - a.likedAt),
      isBrandLiked: (shopName) => keys.has(brandKey(shopName)),
      toggleBrandLike: (shopName) => dispatch({ type: "toggle", name: shopName, at: Date.now() }),
    }
  }, [items])

  return <BrandLikesContext.Provider value={value}>{children}</BrandLikesContext.Provider>
}

export function useBrandLikes(): BrandLikesContextValue {
  const ctx = useContext(BrandLikesContext)
  if (!ctx) throw new Error("useBrandLikes는 LikesProvider(또는 BrandLikesProvider) 안에서만 사용할 수 있습니다")
  return ctx
}
