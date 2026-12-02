import { Page, expect, test } from "@playwright/test"
import { collectPageErrors, likeButton } from "./helpers"

/** 찜 목록 정렬 (src/pages/like/Like/likeSort.ts) */

/** 찜 카드: 상품명과 가격 (표시 순서대로) */
const cards = async (page: Page) => {
  await page.locator(".MuiPaper-root:has(a[href^='/shop/product/'])").first().waitFor()
  return page.locator(".MuiPaper-root:has(a[href^='/shop/product/'])").evaluateAll((els) =>
    els.map((c) => ({
      name: c.querySelectorAll("p")[2]?.textContent?.trim() ?? "",
      price: Number((c.textContent ?? "").match(/([\d,]+) 원/)?.[1]?.replace(/,/g, "") ?? 0),
    })))
}
const names = async (page: Page) => (await cards(page)).map((c) => c.name)
const sortButton = (page: Page) => page.getByRole("button", { name: /^정렬:/ })
async function chooseSort(page: Page, label: string) {
  await sortButton(page).click()
  await page.getByRole("menuitemradio", { name: label }).click()
  await expect(sortButton(page)).toHaveText(label)
}
const RECENT = ["릴렉스 체어 (3colors)", "1인 모던 쇼파", "기획전 시티 쇼파", "올드 가죽쇼파"]

test.describe("찜 목록 정렬", () => {
  test("기본은 최근 찜한 순, 메뉴에 4가지", async ({ page }) => {
    await page.goto("/like")
    await expect(sortButton(page)).toHaveText("최근 찜한 순")
    expect(await names(page)).toEqual(RECENT)
    await sortButton(page).click()
    await expect(page.getByRole("menuitemradio")).toHaveText(["최근 찜한 순", "오래된 순", "낮은 가격순", "높은 가격순"])
  })

  test("오래된 순·가격순, 주소에 sort, 최근 찜한 순으로 돌리면 빠짐", async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto("/like")
    await chooseSort(page, "오래된 순")
    expect(new URL(page.url()).searchParams.get("sort")).toBe("oldest")
    expect(await names(page)).toEqual([...RECENT].reverse())

    await chooseSort(page, "낮은 가격순")
    const asc = (await cards(page)).map((c) => c.price)
    expect(asc).toEqual([...asc].sort((a, b) => a - b))

    await chooseSort(page, "높은 가격순")
    const desc = (await cards(page)).map((c) => c.price)
    expect(desc).toEqual([...desc].sort((a, b) => b - a))

    await chooseSort(page, "최근 찜한 순")
    await expect(page).toHaveURL(/\/like$/)
    expect(await names(page)).toEqual(RECENT)
    errors.expectNone()
  })

  test("새로 찜한 상품: 최근 찜한 순에서는 맨 앞, 오래된 순에서는 맨 뒤", async ({ page }) => {
    await page.goto("/shop")
    await likeButton(page, "원레인 4인용 소파").click()
    await page.goto("/like")
    expect((await names(page))[0]).toBe("원레인 4인용 소파")
    await chooseSort(page, "오래된 순")
    const old = await names(page)
    expect(old[old.length - 1]).toBe("원레인 4인용 소파")
  })

  test("카테고리·품절 제외와 함께, 상세 → 뒤로: 정렬 유지", async ({ page }) => {
    await page.goto("/like?category=sofa&soldOut=hide")
    await chooseSort(page, "높은 가격순")
    const before = await names(page)
    expect(before).not.toContain("1인 모던 쇼파") // 품절 제외
    await page.getByRole("link").filter({ hasText: before[0] }).first().click()
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    await page.getByRole("button", { name: "뒤로 가기" }).click()
    await expect(sortButton(page)).toHaveText("높은 가격순")
    expect(await names(page)).toEqual(before)
    const params = new URL(page.url()).searchParams
    expect([params.get("sort"), params.getAll("category"), params.get("soldOut")]).toEqual(["price_desc", ["sofa"], "hide"])
  })
})
