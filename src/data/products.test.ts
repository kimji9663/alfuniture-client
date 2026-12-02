import { PRODUCTS, SOLD_OUT_IDS, brandInfo, findProduct, getProduct, isSoldOut, productPath, productPathFor } from "./products"
import { shopProductData, likeProductData, rankingProductData } from "./index"

describe("상품 카탈로그", () => {
  // 목업 데이터를 바꿔서 이 숫자가 바뀌면 README·docs/IMPROVEMENTS.md의 상품 수도 함께 고친다
  // (2026-11-25 문서에 54개로 잘못 적었다가 2026-12-02에 발견: 처음부터 53개였음)
  it("상품 53개 (화면별 목업 12개 + 예시 상품 3개, 중복 합침)", () => {
    expect(PRODUCTS).toHaveLength(53)
  })

  it("ID가 모두 다르고 URL에 쓸 수 있는 형식", () => {
    const ids = PRODUCTS.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it("브랜드|모델명|상품명이 같은 상품은 하나로 합친다", () => {
    const keys = PRODUCTS.map((p) => p.key)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it("기존 장바구니 저장값과 호환되는 고정 ID", () => {
    expect(getProduct("camelfton")).toMatchObject({ productName: "카멜프튼", price: 1594500, category: "소파" })
    expect(getProduct("camelpia")).toMatchObject({ productName: "카멜피아", deliveryCharge: 100000 })
    expect(getProduct("morning-desk")).toMatchObject({ productName: "모닝 데스크" })
  })

  it("읽기 쉬운 ID: 브랜드-모델명 (대괄호 접두어 제거)", () => {
    expect(findProduct({ shopName: "One Rain", modelName: "[3Color] OR-205", productName: "원레인 4인용 소파" })?.id).toBe("onerain-or-205")
    expect(findProduct({ shopName: "HC ART", modelName: "[21Series] HCA-309", productName: "HC 아트 우든체어" })?.id).toBe("hcart-hca-309")
  })

  it("같은 브랜드·모델의 다른 상품은 -2를 붙인다", () => {
    expect(findProduct({ shopName: "James Lee - Sofa", modelName: "[23Series] JL-305", productName: "Basic Sofa" })?.id).toBe("jameslee-jl-305")
    expect(findProduct({ shopName: "James Lee - Sofa", modelName: "[23Series] JL-305", productName: "soft_sofa" })?.id).toBe("jameslee-jl-305-2")
  })

  it("화면별 목업 상품이 모두 카탈로그에 있다", () => {
    for (const p of [...shopProductData, ...likeProductData, ...rankingProductData]) {
      expect(findProduct(p)).toBeDefined()
    }
  })

  it("상품 목록 필터 속성과 카테고리를 그대로 가져온다", () => {
    expect(getProduct("onerain-or-205")?.filters?.재질).toEqual(["가죽/인조가죽"])
    expect(getProduct("henredo-hrd-0152")?.category).toBe("의자")
  })

  it("목업에 가격이 없는 상품은 0 (상세에서 '가격 미정')", () => {
    expect(getProduct("onerain-or-102")?.price).toBe(0)
  })

  it("없는 ID", () => {
    expect(getProduct("nope")).toBeUndefined()
    expect(getProduct(undefined)).toBeUndefined()
  })
})

describe("상세 주소", () => {
  it("productPath", () => {
    expect(productPath("onerain-or-205")).toBe("/shop/product/onerain-or-205")
  })
  it("productPathFor: 카탈로그에 없으면 상품 목록으로", () => {
    expect(productPathFor({ shopName: "One Rain", modelName: "[3Color] OR-205", productName: "원레인 4인용 소파" })).toBe("/shop/product/onerain-or-205")
    expect(productPathFor({ shopName: "없음", modelName: "", productName: "없음" })).toBe("/shop")
  })
})

describe("brandInfo", () => {
  it("로고·한글 이름이 있는 브랜드", () => {
    expect(brandInfo("One Rain")).toMatchObject({ name: "One Rain", description: "원레인" })
    expect(brandInfo("One Rain").image).toBeTruthy()
    expect(brandInfo("James Lee - Sofa").name).toBe("James Lee")
  })
  it("로고가 없는 브랜드는 이미지 없이", () => {
    expect(brandInfo("Henredo")).toEqual({ name: "Henredo", description: "", image: "" })
  })
})

describe("품절", () => {
  it("품절 ID는 모두 카탈로그에 있고, 가격이 있는 상품이다", () => {
    for (const id of Array.from(SOLD_OUT_IDS)) {
      expect(getProduct(id)?.soldOut).toBe(true)
      expect(getProduct(id)!.price).toBeGreaterThan(0)
    }
    expect(PRODUCTS.filter((p) => p.soldOut).map((p) => p.id).sort()).toEqual(Array.from(SOLD_OUT_IDS).sort())
  })
  it("찜 목록 예시와 상품 목록에 품절 상품이 하나 이상 있다 ('품절 제외' 확인용)", () => {
    expect(likeProductData.some((p) => findProduct(p)?.soldOut)).toBe(true)
    expect(shopProductData.some((p) => findProduct(p)?.soldOut)).toBe(true)
  })
  it("장바구니 예시 상품은 품절이 아니다", () => {
    expect(isSoldOut("camelpia")).toBe(false)
    expect(isSoldOut("morning-desk")).toBe(false)
    expect(isSoldOut("camelfton")).toBe(false)
  })
  it("isSoldOut: 없는 ID는 품절 아님", () => {
    expect(isSoldOut("henredo-hrd-210")).toBe(true)
    expect(isSoldOut("nope")).toBe(false)
    expect(isSoldOut(undefined)).toBe(false)
  })
})
