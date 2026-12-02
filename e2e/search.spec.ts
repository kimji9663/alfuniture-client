import { Page, expect, test } from "@playwright/test"
import { collectPageErrors } from "./helpers"

/** 상품 검색 (/search, src/pages/search) */

const box = (page: Page) => page.getByRole("searchbox", { name: "상품 검색" })
/** 결과 카드의 상품명 (표시 순서대로) */
const resultNames = (page: Page) =>
  page.locator(".MuiPaper-root:has(a[href^='/shop/product/'])").evaluateAll((cards) =>
    cards.map((c) => c.querySelectorAll("p")[2]?.textContent?.trim() ?? ""))
const q = (page: Page) => new URL(page.url()).searchParams.get("q")

test.describe("상품 검색", () => {
  test("상품 목록의 검색 아이콘 → 검색 화면, 입력칸에 바로 입력", async ({ page }) => {
    await page.goto("/shop")
    await page.getByRole("link", { name: "상품 검색" }).click()
    await expect(page).toHaveURL(/\/search$/)
    await expect(box(page)).toBeFocused()
    await expect(page.getByText("찾고 싶은 상품을 입력해 주세요")).toBeVisible()
  })

  test("입력하는 대로 결과, 주소에 q, 전체 카탈로그에서 찾는다", async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto("/search")
    await box(page).fill("원레인")
    await expect(page.getByText(/^검색 결과 \d+개$/)).toBeVisible()
    const names = await resultNames(page)
    expect(names).toContain("원레인 4인용 소파") // 상품 목록에 있는 상품
    expect(names).toContain("원레인 우든 테이블") // 다른 화면 목업에만 있는 상품
    await expect.poll(() => q(page)).toBe("원레인") // 입력이 멈추면 주소에 반영
    errors.expectNone()
  })

  test("가격 미정 상품은 '가격 미정'으로 표시 (0원 아님)", async ({ page }) => {
    await page.goto("/search?q=" + encodeURIComponent("원레인 우든 테이블"))
    const card = page.locator(".MuiPaper-root").filter({ hasText: "OR-102" })
    await expect(card.getByText("가격 미정")).toBeVisible()
    await expect(card.getByText(/^0 원$/)).toHaveCount(0)
  })

  test("결과 → 상품 상세 → 뒤로: 검색어와 결과 그대로", async ({ page }) => {
    await page.goto("/search")
    await box(page).fill("제임스리")
    await expect.poll(() => q(page)).toBe("제임스리")
    const before = await resultNames(page)
    await page.getByRole("link").filter({ hasText: "제임스리 아트체어" }).first().click()
    await expect(page.getByRole("heading", { level: 1, name: "제임스리 아트체어" })).toBeVisible()
    await page.getByRole("button", { name: "뒤로 가기" }).click()
    await expect(box(page)).toHaveValue("제임스리")
    expect(await resultNames(page)).toEqual(before)
  })

  test("검색 결과 정렬: 낮은 가격순, 가격 미정은 뒤로, 주소에 sort", async ({ page }) => {
    await page.goto("/search?q=" + encodeURIComponent("원레인"))
    await page.getByRole("button", { name: /^정렬:/ }).click()
    await page.getByRole("menuitemradio", { name: "낮은 가격순" }).click()
    await expect(page.getByRole("button", { name: /^정렬:/ })).toHaveText("낮은 가격순")
    expect(new URL(page.url()).searchParams.get("sort")).toBe("price_asc")
    expect(q(page)).toBe("원레인")
    const prices = await page.locator(".MuiPaper-root:has(a[href^='/shop/product/'])").evaluateAll((cards) =>
      cards.map((c) => (c.textContent ?? "").match(/([\d,]+) 원|가격 미정/)?.[0] ?? ""))
    const known = prices.filter((p) => p !== "가격 미정").map((p) => Number(p.replace(/[^\d]/g, "")))
    expect(known).toEqual([...known].sort((a, b) => a - b))
    expect(prices.slice(known.length).every((p) => p === "가격 미정")).toBe(true)
  })

  test("결과 없음 안내, 지우기 버튼은 입력칸을 비우고 주소에서도 q를 뺀다", async ({ page }) => {
    await page.goto("/search?q=" + encodeURIComponent("우주선"))
    await expect(page.getByText("‘우주선’에 맞는 상품이 없습니다.")).toBeVisible()
    await page.getByRole("button", { name: "검색어 지우기" }).click()
    await expect(box(page)).toHaveValue("")
    await expect(box(page)).toBeFocused()
    await expect(page).toHaveURL(/\/search$/)
    await expect(page.getByText("찾고 싶은 상품을 입력해 주세요")).toBeVisible()
  })

  test("입력해도 기록이 쌓이지 않는다: 뒤로 가기는 이전 화면으로", async ({ page }) => {
    await page.goto("/shop")
    await page.getByRole("link", { name: "상품 검색" }).click()
    await box(page).fill("소파")
    await expect.poll(() => q(page)).toBe("소파")
    await box(page).fill("체어")
    await expect.poll(() => q(page)).toBe("체어")
    await page.goBack()
    await expect(page).toHaveURL(/\/shop$/)
  })
})
