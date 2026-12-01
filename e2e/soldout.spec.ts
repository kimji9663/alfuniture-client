import { Page, expect, test } from "@playwright/test"
import { CART_KEY, cartBuyButton, cartPayment, collectPageErrors, orderAmounts } from "./helpers"

/**
 * 품절 상품 (src/data/products.ts의 SOLD_OUT_IDS)
 * - 1인 모던 쇼파 (henredo-hrd-210): 찜 목록 예시 상품
 * - HC 아트 우든체어 (hcart-hca-309): 상품 목록 상품
 */

/** 찜 목록 화면의 상품명 (표시 순서대로) */
const likedNames = async (page: Page) => {
  // 찜 화면은 코드 분할 청크라 카드가 그려질 때까지 기다린 뒤 읽는다
  await page.locator(".MuiPaper-root").first().waitFor()
  return page.locator(".MuiPaper-root").evaluateAll((cards) => cards.map((c) => c.querySelectorAll("p")[2]?.textContent?.trim() ?? ""))
}

/** 상품 카드: 상품명을 포함하는 카드(Paper) */
const productCard = (page: Page, productName: string) =>
  page.locator(".MuiPaper-root").filter({ has: page.getByText(productName, { exact: true }) })

test.describe("품절", () => {
  test("상품 목록: 품절 상품 카드에만 '품절' 표시", async ({ page }) => {
    await page.goto("/shop")
    await expect(productCard(page, "HC 아트 우든체어").getByTestId("sold-out")).toHaveText("품절")
    await expect(productCard(page, "원레인 4인용 소파").getByTestId("sold-out")).toHaveCount(0)
  })

  test("상세: 가격은 보이고 '품절', 장바구니·구매 버튼 비활성", async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto("/shop/product/henredo-hrd-210")
    await expect(page.getByRole("heading", { level: 1, name: "1인 모던 쇼파" })).toBeVisible()
    await expect(page.getByText("6,790,000원")).toBeVisible()
    await expect(page.getByText(/지금은 구매할 수 없어요/)).toBeVisible()
    await expect(page.getByRole("button", { name: "장바구니", exact: true })).toBeDisabled()
    await expect(page.getByRole("button", { name: "품절", exact: true })).toBeDisabled()
    errors.expectNone()
  })

  test("찜 목록 '품절 제외': 켜면 품절 상품이 빠지고, 끄면 돌아온다", async ({ page }) => {
    await page.goto("/like")
    expect(await likedNames(page)).toEqual(["릴렉스 체어 (3colors)", "1인 모던 쇼파", "기획전 시티 쇼파", "올드 가죽쇼파"])
    await expect(productCard(page, "1인 모던 쇼파").getByTestId("sold-out")).toBeVisible()

    const exclude = page.getByRole("checkbox", { name: "품절 제외" })
    await exclude.check()
    await expect(page.getByText("1인 모던 쇼파", { exact: true })).toHaveCount(0)
    expect(await likedNames(page)).toEqual(["릴렉스 체어 (3colors)", "기획전 시티 쇼파", "올드 가죽쇼파"])

    await exclude.uncheck()
    await expect(page.getByText("1인 모던 쇼파", { exact: true })).toBeVisible()
  })

  test("장바구니에 있던 상품이 품절: 남아 있고 선택 불가, 금액·주문에서 빠진다, 삭제는 가능", async ({ page }) => {
    // 이미 담겨 있던 상품이 나중에 품절된 상황 (예시 상품 2개 + 품절 상품)
    await page.addInitScript((k) => {
      if (localStorage.getItem(k) !== null) return
      localStorage.setItem(k, JSON.stringify([
        { id: "camelpia|베이지|라탄", productId: "camelpia", shopName: "ALFDEN", modelName: "[23Series] AD-388", productName: "카멜피아", option1: "베이지", option2: "라탄", price: 240000, count: 2, deliveryCharge: 100000 },
        { id: "morning-desk|옐로우 우든|", productId: "morning-desk", shopName: "ALFDEN", modelName: "[23Series] AD-388", productName: "모닝 데스크", option1: "옐로우 우든", option2: null, price: 300000, count: 1, deliveryCharge: 0 },
        { id: "henredo-hrd-210|블랙|", productId: "henredo-hrd-210", shopName: "Henredo", modelName: "[22s] HRD-210", productName: "1인 모던 쇼파", option1: "블랙", option2: null, price: 6790000, count: 1, deliveryCharge: 0 },
      ]))
    }, CART_KEY)
    await page.goto("/cart")

    const soldOutCheckbox = page.getByRole("checkbox", { name: "1인 모던 쇼파 선택" })
    await expect(soldOutCheckbox).toBeDisabled()
    await expect(soldOutCheckbox).not.toBeChecked()
    await expect(page.getByTestId("sold-out")).toBeVisible()
    await expect(page.getByRole("button", { name: "1인 모던 쇼파 수량 늘리기" })).toBeDisabled()
    // 품절 상품 제외: 240,000 × 2 + 300,000 + 배송비 100,000
    expect(await cartPayment(page)).toContain("880,000원")
    await expect(cartBuyButton(page)).toHaveText("2개 선택상품 구매하기")

    await cartBuyButton(page).click()
    await expect(page).toHaveURL(/\/order$/)
    await expect(page.getByText(/1인 모던 쇼파/)).toHaveCount(0)
    expect((await orderAmounts(page)).productTotal).toBe("780,000원")

    await page.goBack()
    await page.getByRole("button", { name: "1인 모던 쇼파 삭제" }).click()
    await expect(page.getByRole("checkbox", { name: "1인 모던 쇼파 선택" })).toHaveCount(0)
    expect(await cartPayment(page)).toContain("880,000원")
  })
})
