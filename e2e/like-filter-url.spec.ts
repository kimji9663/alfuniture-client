import { Page, expect, test } from "@playwright/test"
import { collectPageErrors } from "./helpers"

/** 찜 화면의 탭·카테고리·품절 제외를 주소에 유지 (src/pages/like/Like/likeParams.ts) */

/** 찜 목록의 상품명 (표시 순서대로) */
const likedNames = async (page: Page) => {
  await page.locator(".MuiPaper-root").first().waitFor()
  return page.locator(".MuiPaper-root").evaluateAll((cards) => cards.map((c) => c.querySelectorAll("p")[2]?.textContent?.trim() ?? ""))
}
const categoryBox = (page: Page, name: string) => page.locator(`input[id="${name}"]`)
const allBox = (page: Page) => page.locator("#check_all")
const soldOutBox = (page: Page) => page.getByRole("checkbox", { name: "품절 제외" })
const search = (page: Page) => new URL(page.url()).searchParams

test.describe("찜 화면 상태를 주소에 유지", () => {
  test("카테고리·품절 제외 → 주소에 반영 → 상품 상세 → 뒤로: 그대로", async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto("/like")
    expect(await likedNames(page)).toEqual(["릴렉스 체어 (3colors)", "1인 모던 쇼파", "기획전 시티 쇼파", "올드 가죽쇼파"])

    await page.locator('label[for="소파"]').click()
    await soldOutBox(page).check()
    expect(search(page).getAll("category")).toEqual(["sofa"])
    expect(search(page).get("soldOut")).toBe("hide")
    const filtered = await likedNames(page)
    expect(filtered).not.toContain("릴렉스 체어 (3colors)") // 의자
    expect(filtered).not.toContain("1인 모던 쇼파") // 품절
    expect(filtered.length).toBeGreaterThan(0)

    await page.getByRole("link").filter({ hasText: filtered[0] }).first().click()
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    await page.getByRole("button", { name: "뒤로 가기" }).click()

    await expect(page).toHaveURL(/\/like\?/)
    await expect(categoryBox(page, "소파")).toBeChecked()
    await expect(allBox(page)).not.toBeChecked()
    await expect(soldOutBox(page)).toBeChecked()
    expect(await likedNames(page)).toEqual(filtered)
    errors.expectNone()
  })

  test("주소로 바로 열면 적용, 새로 고쳐도 그대로", async ({ page }) => {
    await page.goto("/like?category=chair")
    await expect(categoryBox(page, "의자")).toBeChecked()
    expect(await likedNames(page)).toEqual(["릴렉스 체어 (3colors)"])
    await page.reload()
    await expect(categoryBox(page, "의자")).toBeChecked()
    expect(await likedNames(page)).toEqual(["릴렉스 체어 (3colors)"])
  })

  test("마지막 카테고리를 끄면 전체, '전체'를 누르면 쿼리에서 빠짐", async ({ page }) => {
    await page.goto("/like?category=chair&soldOut=hide")
    await page.locator('label[for="의자"]').click()
    await expect(allBox(page)).toBeChecked()
    expect(search(page).getAll("category")).toEqual([])
    expect(search(page).get("soldOut")).toBe("hide") // 다른 값은 유지

    await page.locator('label[for="소파"]').click()
    expect(search(page).getAll("category")).toEqual(["sofa"])
    await page.locator('label[for="check_all"]').click()
    await expect(allBox(page)).toBeChecked()
    expect(search(page).getAll("category")).toEqual([])
  })

  test("브랜드 탭 → 브랜드 화면 → 뒤로: 브랜드 탭 그대로", async ({ page }) => {
    await page.goto("/like")
    await page.getByRole("tab", { name: "브랜드" }).click()
    expect(search(page).get("tab")).toBe("brand")
    await page.getByRole("button").filter({ hasText: /./ }).filter({ has: page.locator(".MuiListItemAvatar-root") }).first().click()
    await expect(page).toHaveURL(/\/style\/brand$/)
    await page.goBack()
    await expect(page.getByRole("tab", { name: "브랜드" })).toHaveAttribute("aria-selected", "true")
    await expect(page.getByText(/개의 브랜드$/)).toBeVisible()
  })

  test("바꿔도 기록이 쌓이지 않는다: 뒤로 가기는 이전 페이지로", async ({ page }) => {
    await page.goto("/home")
    await page.goto("/like")
    await page.locator('label[for="소파"]').click()
    await page.getByRole("tab", { name: "브랜드" }).click()
    await page.goBack()
    await expect(page).toHaveURL(/\/home$/)
  })

  test("잘못된 주소: 모르는 값은 무시하고 기본 화면, 오류 없음", async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto("/like?category=spaceship&tab=other&soldOut=yes")
    await expect(page.getByRole("tab", { name: "상품" })).toHaveAttribute("aria-selected", "true")
    await expect(allBox(page)).toBeChecked()
    await expect(soldOutBox(page)).not.toBeChecked()
    expect(await likedNames(page)).toHaveLength(4)
    errors.expectNone()
  })
})

test.describe("찜 목록 스크롤 위치 복원", () => {
  test.use({ viewport: { width: 420, height: 560 } })

  test("스크롤한 위치에서 상세로 갔다가 돌아오면 같은 위치", async ({ page }) => {
    await page.goto("/like")
    await likedNames(page)
    const scrollTop = (set: boolean) =>
      page.evaluate((set) => {
        const el = Array.from(document.querySelectorAll<HTMLElement>("div")).find(
          (d) => getComputedStyle(d).overflowY === "auto" && d.scrollHeight > d.clientHeight + 4,
        )!
        if (set) {
          el.scrollTop = el.scrollHeight
          el.dispatchEvent(new Event("scroll"))
        }
        return el.scrollTop
      }, set)
    const top = await scrollTop(true)
    expect(top).toBeGreaterThan(100)

    await page.getByRole("link").filter({ hasText: "올드 가죽쇼파" }).first().click()
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    await page.getByRole("button", { name: "뒤로 가기" }).click()
    await likedNames(page)
    expect(Math.abs((await scrollTop(false)) - top)).toBeLessThanOrEqual(1)
  })
})
