import { Page, expect, test } from "@playwright/test"
import { collectPageErrors } from "./helpers"

/** 브랜드 찜 (src/store/brandLikes.tsx) */

const brandTabNames = async (page: Page) => {
  await page.goto("/like?tab=brand")
  await expect(page.getByText(/개의 브랜드$|찜한 브랜드가 없습니다/)).toBeVisible()
  return page.locator(".MuiListItem-root .MuiListItemText-root").allInnerTexts()
}
const brandHeart = (page: Page, name: string) => page.getByRole("button", { name: `${name} 브랜드 찜` })

test.describe("브랜드 찜", () => {
  test("첫 방문: 예전 브랜드 탭과 같은 4개 (오타 Rerobiey → Aerobiey)", async ({ page }) => {
    expect(await brandTabNames(page)).toEqual(["James Lee", "ALFDN", "Aerobiey", "CLODS"])
    await expect(page.getByText("4개의 브랜드")).toBeVisible()
  })

  test("상품 상세에서 찜 → 브랜드 탭 맨 앞 → 탭에서 해제 → 상세 하트도 꺼짐", async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto("/shop/product/onerain-or-205")
    await expect(brandHeart(page, "One Rain")).toHaveAttribute("aria-pressed", "false")
    await brandHeart(page, "One Rain").click()
    await expect(brandHeart(page, "One Rain")).toHaveAttribute("aria-pressed", "true")

    expect((await brandTabNames(page))[0]).toBe("One Rain")
    await expect(page.getByText("5개의 브랜드")).toBeVisible()

    await brandHeart(page, "One Rain").click()
    await expect(page.locator(".MuiListItem-root", { hasText: "One Rain" })).toHaveCount(0)
    await expect(page.getByText("4개의 브랜드")).toBeVisible()

    await page.goto("/shop/product/onerain-or-205")
    await expect(brandHeart(page, "One Rain")).toHaveAttribute("aria-pressed", "false")
    errors.expectNone()
  })

  test("다른 표기도 같은 브랜드: ALFDEN 상품의 하트는 ALFDN 찜과 같다", async ({ page }) => {
    await page.goto("/shop/product/camelpia") // 브랜드 표기 ALFDEN
    await expect(brandHeart(page, "ALFDEN")).toHaveAttribute("aria-pressed", "true")
    await brandHeart(page, "ALFDEN").click()
    expect(await brandTabNames(page)).not.toContain("ALFDN")
  })

  test("작가 프로필 하트: 처음엔 찜한 상태(빨강), 누르면 해제되고 새로 고쳐도 유지", async ({ page }) => {
    await page.goto("/profile")
    const heart = brandHeart(page, "James Lee")
    await expect(heart).toHaveAttribute("aria-pressed", "true")
    await heart.click()
    await expect(heart).toHaveAttribute("aria-pressed", "false")
    await page.reload()
    await expect(brandHeart(page, "James Lee")).toHaveAttribute("aria-pressed", "false")
    expect(await brandTabNames(page)).not.toContain("James Lee")
  })

  test("모두 해제하면 빈 화면 안내", async ({ page }) => {
    await page.goto("/like?tab=brand")
    for (const name of ["James Lee", "ALFDN", "Aerobiey", "CLODS"]) await brandHeart(page, name).click()
    await expect(page.getByText("찜한 브랜드가 없습니다.")).toBeVisible()
  })

  test("브랜드 줄·상세 브랜드 영역을 누르면 브랜드 화면", async ({ page }) => {
    await page.goto("/like?tab=brand")
    await page.locator(".MuiListItemButton-root", { hasText: "CLODS" }).click()
    await expect(page).toHaveURL(/\/style\/brand$/)
    await page.goto("/shop/product/onerain-or-205")
    await page.getByRole("button", { name: /원레인/ }).first().click()
    await expect(page).toHaveURL(/\/style\/brand$/)
  })

  test("다른 탭에서 찜하면 이 탭에 반영된다", async ({ context }) => {
    const a = await context.newPage()
    const b = await context.newPage()
    await a.goto("/like?tab=brand")
    await expect(a.getByText("4개의 브랜드")).toBeVisible()
    await b.goto("/shop/product/onerain-or-205")
    await brandHeart(b, "One Rain").click()
    await expect(a.getByText("5개의 브랜드")).toBeVisible()
  })
})
