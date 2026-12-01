import { expect, test } from "@playwright/test"
import { bottomButton, cartCard, cartPayment, chooseProductOptions, collectPageErrors, couponItem, likeButton, openCouponList } from "./helpers"

test.describe("상품 ID 라우팅", () => {
  test("상품 목록 카드 → 그 상품의 상세 (새로 고침 없이)", async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto("/shop")
    await page.evaluate(() => ((window as any).__spa = true))
    await page.getByRole("link").filter({ hasText: "원레인 4인용 소파" }).first().click()

    await expect(page).toHaveURL(/\/shop\/product\/onerain-or-205$/)
    await expect(page.getByRole("heading", { level: 1, name: "원레인 4인용 소파" })).toBeVisible()
    await expect(page.getByText("3,230,000원")).toBeVisible()
    await expect(page.getByText("3 COLOR")).toBeVisible()
    await expect(page.getByRole("img", { name: "원레인 4인용 소파" })).toBeVisible()
    await expect(page).toHaveTitle("원레인 4인용 소파 | Alfuniture")
    expect(await page.evaluate(() => (window as any).__spa)).toBe(true) // 페이지 전체를 새로 불러오지 않음
    errors.expectNone()
  })

  test("다른 브랜드 상품을 담으면 브랜드 쿠폰을 실제로 쓸 수 있다 (원레인 → ONERAIN 쿠폰)", async ({ page }) => {
    await page.goto("/shop/product/onerain-or-205")
    await bottomButton(page, "장바구니").click()
    await chooseProductOptions(page)
    await bottomButton(page, "장바구니").click()
    await page.getByRole("button", { name: "확인" }).click()
    await page.getByRole("button", { name: "장바구니 보기" }).click()

    const card = cartCard(page, "원레인 4인용 소파")
    await expect(card).toContainText("One Rain")
    await expect(card.getByRole("img", { name: "원레인 4인용 소파" })).toHaveAttribute("src", /\.webp$/)

    // 예시 상품 2개는 빼고 원레인만 주문
    for (const name of ["카멜피아", "모닝 데스크"]) await cartCard(page, name).getByRole("checkbox").uncheck()
    expect(await cartPayment(page)).toContain("3,230,000원")
    await page.getByRole("button", { name: /선택상품 구매하기/ }).click()

    await openCouponList(page)
    await expect(couponItem(page, "ONERAIN")).toContainText("ONERAIN 상품 3,230,000원에 적용")
    await couponItem(page, "ONERAIN").click()
    await expect(page.getByText(/ONERAIN 10% -323,000원/)).toBeVisible()
  })

  test("상세에서 찜하면 찜 목록에 그 상품이 이미지와 함께", async ({ page }) => {
    await page.goto("/shop/product/hcart-hca-309")
    await page.getByRole("button", { name: "좋아요" }).first().click()
    await page.goto("/like")
    const card = page.locator(".MuiPaper-root").first()
    await expect(card).toContainText("HC 아트 우든체어")
    await expect(card.locator("img")).toHaveAttribute("src", /\.webp$/)
    // 찜 목록 카드에서 다시 상세로
    await card.getByRole("link").first().click()
    await expect(page).toHaveURL(/\/shop\/product\/hcart-hca-309$/)
  })

  test("상세에서 다른 상품으로 가면 고른 옵션이 남지 않는다", async ({ page }) => {
    await page.goto("/shop/product/onerain-or-205")
    await bottomButton(page, "장바구니").click()
    await page.locator('label[for="check_브라운"]').click()
    await expect(page.locator("#check_브라운")).toBeChecked()
    await page.goto("/shop")
    await page.getByRole("link").filter({ hasText: "제임스리 아트체어" }).first().click()
    await expect(page.getByRole("heading", { level: 1, name: "제임스리 아트체어" })).toBeVisible()
    await bottomButton(page, "장바구니").click()
    await expect(page.locator("#check_브라운")).not.toBeChecked()
  })

  test("목업에 가격이 없는 상품: '가격 미정', 구매 버튼 비활성", async ({ page }) => {
    await page.goto("/shop/product/onerain-or-102")
    await expect(page.getByText("가격 미정")).toBeVisible()
    await expect(bottomButton(page, "장바구니")).toBeDisabled()
    await expect(bottomButton(page, "구매하기")).toBeDisabled()
  })

  test("없는 상품 ID는 404", async ({ page }) => {
    await page.goto("/shop/product/no-such-product")
    await expect(page.getByRole("heading", { name: "페이지를 찾을 수 없어요" })).toBeVisible()
  })

  test("예전 주소 /shop/product_view는 카멜프튼 상세로", async ({ page }) => {
    await page.goto("/shop/product_view")
    await expect(page).toHaveURL(/\/shop\/product\/camelfton$/)
    await expect(page.getByRole("heading", { level: 1, name: "카멜프튼" })).toBeVisible()
  })

  test("홈 가로 카드 → 상세", async ({ page }) => {
    await page.goto("/")
    await likeButton(page, "Basic Sofa").scrollIntoViewIfNeeded()
    await page.getByRole("link").filter({ hasText: "Basic Sofa" }).first().click()
    await expect(page).toHaveURL(/\/shop\/product\/jameslee-jl-305$/)
    await expect(page.getByRole("heading", { level: 1, name: "Basic Sofa" })).toBeVisible()
  })
})
