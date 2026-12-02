/**
 * 상품 카탈로그 (모든 목업 상품을 한곳에)
 *
 * 목업 데이터는 화면마다 배열이 따로 있고 id가 배열마다 0부터 시작해 겹친다.
 * 여기서 "브랜드|모델명|상품명"으로 중복을 없애고, 상품마다 URL에 쓸 고유 ID(slug)를 붙인다.
 *   예) One Rain "[3Color] OR-205" → onerain-or-205
 *   같은 브랜드·모델의 다른 상품은 -2, -3을 붙인다 (목록 순서가 같으면 항상 같은 ID)
 *
 * 상품 상세: /shop/product/:productId  (productPath)
 */
import {
  shopProductData, likeProductData, homeBrandProductData, rankingProductData, recentlyProductData,
  brandShopPanelProductData, brandStoryData, editorPickData, monthlyPostData, styleBrandProductData,
  homeStylingProductData, brandRakingSwiperData,
} from "./index"
import { sofa01, table01 } from "../assets/images/product"
import { aerobiey, alfdn, clods, jameslee, onerain } from "../assets/images/logo"
import { normalizeBrand } from "../utils/pricing"
import type { ProductFilterAttributes } from "../pages/shop/filterProducts"

export interface Product {
  /** URL에 쓰는 고유 ID (slug) */
  id: string
  /** 브랜드|모델명|상품명 (찜 목록 등 기존 저장값과 호환) */
  key: string
  shopName: string
  modelName: string
  productName: string
  price: number
  imgsrc: string
  /** 색상 견본 (#RRGGBB) */
  colors: string[]
  /** 소파·의자 등 (찜 목록 카테고리 필터) */
  category?: string
  /** 상품 목록 필터 속성 */
  filters?: ProductFilterAttributes
  /** 장바구니 예상 배송비 */
  deliveryCharge: number
  /** 품절 (담기·구매 불가) */
  soldOut: boolean
}

type ProductTarget = { shopName: string; modelName: string; productName: string }

export const productKey = (p: ProductTarget) =>
  [p.shopName, p.modelName, p.productName].map((s) => (s ?? "").trim()).join("|")

/** "James Lee - Sofa" → "jameslee", "[3Color] OR-205" → "or-205" */
const brandSlug = (shopName: string) => normalizeBrand(shopName.split(" - ")[0])
const modelSlug = (modelName: string) =>
  modelName.replace(/\[[^\]]*\]/g, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")

/**
 * 품절 상품 (목업 데이터에 재고 필드가 없어 여기서 지정. 백엔드 연동 때 상품 데이터의 값으로 바꾼다)
 * 찜 목록 예시 상품 1개(1인 모던 쇼파)와 상품 목록 상품 1개(HC 아트 우든체어). 장바구니 예시 상품(camelpia, morning-desk)은 넣지 않는다
 */
export const SOLD_OUT_IDS: ReadonlySet<string> = new Set(["henredo-hrd-210", "hcart-hca-309"])

/** 상품 상세·장바구니 예시에만 있던 상품 (ID를 고정해 기존 장바구니 저장값과 호환) */
const FIXED: Product[] = [
  { id: "camelfton", key: "", shopName: "ALFDN", modelName: "", productName: "카멜프튼", price: 1594500, imgsrc: sofa01, colors: ["#494A4C", "#192552", "#D67531"], category: "소파", deliveryCharge: 0 },
  { id: "camelpia", key: "", shopName: "ALFDEN", modelName: "[23Series] AD-388", productName: "카멜피아", price: 240000, imgsrc: sofa01, colors: [], category: "소파", deliveryCharge: 100000 },
  { id: "morning-desk", key: "", shopName: "ALFDEN", modelName: "[23Series] AD-388", productName: "모닝 데스크", price: 300000, imgsrc: table01, colors: [], category: "테이블", deliveryCharge: 0 },
].map((p) => ({ ...p, key: productKey(p), soldOut: false }))

/** 목업 배열의 상품 한 개 (배열마다 있는 필드가 달라서 모두 선택) */
interface RawProduct {
  shopName?: string
  modelName?: string
  productName?: string
  price?: number | string
  imgsrc?: string
  colors?: string[]
  /** 카테고리 (소파·의자 등) */
  name?: string
  filters?: ProductFilterAttributes
}

/** 목업 배열 (이 순서대로 ID를 붙인다. 순서를 바꾸면 ID가 바뀔 수 있음) */
const SOURCES: RawProduct[][] = [
  shopProductData, likeProductData, homeBrandProductData, rankingProductData, recentlyProductData,
  brandShopPanelProductData, brandStoryData, editorPickData, monthlyPostData, styleBrandProductData,
  homeStylingProductData,
  // 브랜드 랭킹은 브랜드 아래에 상품 목록이 중첩되어 있다
  brandRakingSwiperData.flatMap((brand) => brand.productList ?? []),
]

function buildCatalog(): Product[] {
  const byKey = new Map<string, Product>()
  const usedIds = new Set<string>()
  for (const p of FIXED) {
    byKey.set(p.key, p)
    usedIds.add(p.id)
  }
  for (const list of SOURCES) {
    for (const raw of list) {
      if (!raw?.productName || !raw?.imgsrc || !raw.shopName) continue
      const target = { shopName: raw.shopName, modelName: raw.modelName ?? "", productName: raw.productName }
      const key = productKey(target)
      if (byKey.has(key)) continue
      const base = [brandSlug(raw.shopName), modelSlug(raw.modelName ?? "")].filter(Boolean).join("-") || "product"
      let id = base
      for (let n = 2; usedIds.has(id); n++) id = `${base}-${n}`
      usedIds.add(id)
      byKey.set(key, {
        id,
        key,
        shopName: raw.shopName.trim(),
        modelName: (raw.modelName ?? "").trim(),
        productName: raw.productName.trim(),
        price: Number(raw.price) || 0,
        imgsrc: raw.imgsrc,
        colors: Array.isArray(raw.colors) ? raw.colors : [],
        category: raw.name,
        filters: raw.filters,
        deliveryCharge: 0,
        soldOut: false,
      })
    }
  }
  return Array.from(byKey.values()).map((p) => (SOLD_OUT_IDS.has(p.id) ? { ...p, soldOut: true } : p))
}

export const PRODUCTS: Product[] = buildCatalog()
const BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]))
const BY_KEY = new Map(PRODUCTS.map((p) => [p.key, p]))

export const getProduct = (id: string | undefined | null) => (id ? BY_ID.get(id) : undefined)
export const findProductByKey = (key: string) => BY_KEY.get(key)
export const findProduct = (p: ProductTarget) => BY_KEY.get(productKey(p))
/** 품절 여부 (카탈로그에 없는 상품은 품절 아님) */
export const isSoldOut = (id: string | undefined | null) => !!getProduct(id)?.soldOut

/** 상품 상세 주소 */
export const productPath = (id: string) => `/shop/product/${encodeURIComponent(id)}`
/** 카드 등에서 브랜드·모델·상품명으로 상세 주소 찾기 (카탈로그에 없으면 상품 목록) */
export const productPathFor = (p: ProductTarget) => {
  const found = findProduct(p)
  return found ? productPath(found.id) : "/shop"
}

/**
 * 철자가 다른 같은 브랜드 (2026-12-02 결정)
 * - ALFDEN = ALFDN (기존 코드도 둘 다 "알프든" 로고를 썼다)
 * - Rerobiey = Aerobiey (찜 브랜드 목록 목업의 오타)
 * Henredo와 Henredn은 별개 브랜드로 둔다 (/editor_pick/henredn 경로가 따로 있음)
 */
const BRAND_ALIASES: Record<string, string> = { alfden: "alfdn", rerobiey: "aerobiey" }

/** 브랜드 키: 대소문자·띄어쓰기·" - Sofa" 차이를 없애고 같은 브랜드의 다른 철자를 합친다 ("One Rain"·"ONERAIN" → "onerain") */
export const brandKey = (shopName: string) => {
  const slug = brandSlug(shopName)
  return BRAND_ALIASES[slug] ?? slug
}

/** 브랜드 버튼에 보여 줄 로고·한글 이름 (목업에 있는 브랜드만) */
const BRANDS: Record<string, { logo?: string; description?: string }> = {
  aerobiey: { logo: aerobiey, description: "에어로우뷔" },
  alfdn: { logo: alfdn, description: "알프든" },
  clods: { logo: clods },
  jameslee: { logo: jameslee, description: "제임스 리" },
  onerain: { logo: onerain, description: "원레인" },
}
export const brandInfo = (shopName: string) => {
  const b = BRANDS[brandKey(shopName)] ?? {}
  return { name: shopName.split(" - ")[0], description: b.description ?? "", image: b.logo ?? "" }
}
