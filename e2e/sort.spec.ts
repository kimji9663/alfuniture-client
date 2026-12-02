import { Page, expect, test } from "@playwright/test"
import { collectPageErrors } from "./helpers"

/** 상품 목록 정렬 (src/pages/shop/sortProducts.ts) */

const ALL = ["원레인 4인용 소파", "알프든 옐로우소파", "제임스리 아트체어", "HC 아트 우든체어"]
/** 화면에 보이는 순서대로 상품명 */
const order = async (page: Page) => {
  await page.getByText(ALL[0], { exact: true }).or(page.getByText("조건에 맞는 상품이 없습니다.")).first().waitFor()
  // 상품 카드만 (숨은 필터 서랍도 .MuiPaper-root라서 상품 링크가 있는 것만)
  return page.locator(".MuiPaper-root:has(a[href^='/shop/product/'])").evaluateAll((cards, all) =>
    cards.map((c) => Array.from(c.querySelectorAll("p")).map((p) => p.textContent?.trim() ?? "").find((t) => all.includes(t)) ?? ""), ALL)
}
const sortButton = (page: Page) => page.getByRole("button", { name: /^정렬:/ })
async function chooseSort(page: Page, label: string) {
  await sortButton(page).click()
  await page.getByRole("menuitemradio", { name: label }).click()
  await expect(page.getByRole("menu")).toBeHidden()
}
const search = (page: Page) => new URL(page.url()).searchParams

test.describe("상품 목록 정렬", () => {
  test("처음엔 기본순, 메뉴에 3가지와 현재 선택 표시", async ({ page }) => {
    await page.goto("/shop")
    await expect(sortButton(page)).toHaveText("기본순")
    expect(await order(page)).toEqual(ALL)
    await sortButton(page).click()
    await expect(page.getByRole("menuitemradio")).toHaveText(["기본순", "낮은 가격순", "높은 가격순"])
    await expect(page.getByRole("menuitemradio", { name: "기본순" })).toHaveAttribute("aria-checked", "true")
  })

  test("낮은 가격순·높은 가격순, 주소에 sort, 기본순으로 돌리면 주소에서 빠짐", async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto("/shop")
    await chooseSort(page, "낮은 가격순")
    expect(search(page).get("sort")).toBe("price_asc")
    await expect(sortButton(page)).toHaveText("낮은 가격순")
    // 13만 · 23만 · 143만 · 323만
    expect(await order(page)).toEqual(["HC 아트 우든체어", "제임스리 아트체어", "알프든 옐로우소파", "원레인 4인용 소파"])

    await chooseSort(page, "높은 가격순")
    expect(search(page).get("sort")).toBe("price_desc")
    expect(await order(page)).toEqual(["원레인 4인용 소파", "알프든 옐로우소파", "제임스리 아트체어", "HC 아트 우든체어"])

    await chooseSort(page, "기본순")
    await expect(page).toHaveURL(/\/shop$/)
    expect(await order(page)).toEqual(ALL)
    errors.expectNone()
  })

  test("필터와 함께: 정렬은 유지되고, 필터 초기화해도 정렬은 그대로", async ({ page }) => {
    await page.goto("/shop?sort=price_desc&style=" + encodeURIComponent("모던"))
    expect(await order(page)).toEqual(["원레인 4인용 소파", "제임스리 아트체어"])
    await page.getByRole("button", { name: "필터 초기화" }).click()
    expect(search(page).get("sort")).toBe("price_desc")
    expect(search(page).getAll("style")).toEqual([])
    expect(await order(page)).toEqual(["원레인 4인용 소파", "알프든 옐로우소파", "제임스리 아트체어", "HC 아트 우든체어"])
  })

  test("정렬 → 상품 상세 → 뒤로: 정렬 그대로", async ({ page }) => {
    await page.goto("/shop")
    await chooseSort(page, "낮은 가격순")
    await page.getByRole("link").filter({ hasText: "제임스리 아트체어" }).first().click()
    await expect(page.getByRole("heading", { level: 1, name: "제임스리 아트체어" })).toBeVisible()
    await page.getByRole("button", { name: "뒤로 가기" }).click()
    await expect(sortButton(page)).toHaveText("낮은 가격순")
    expect(await order(page)).toEqual(["HC 아트 우든체어", "제임스리 아트체어", "알프든 옐로우소파", "원레인 4인용 소파"])
  })

  test("모르는 정렬 값은 기본순", async ({ page }) => {
    await page.goto("/shop?sort=popular")
    await expect(sortButton(page)).toHaveText("기본순")
    expect(await order(page)).toEqual(ALL)
  })
})
