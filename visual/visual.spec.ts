import fs from "fs"
import path from "path"
import { Page, expect, test } from "@playwright/test"
import { cartBuyButton, chooseProductOptions, bottomButton } from "../e2e/helpers"

/**
 * 화면 스크린샷 비교 (playwright.visual.config.ts)
 * - 모든 경로 + 주요 상태(옵션 서랍, 모달, 필터 서랍, 주문서, 쿠폰 서랍, 주문 완료)
 * - 페이지 전체 + 안쪽 스크롤 영역(상품 목록·마이페이지 등은 페이지가 아니라 상자 안에서 스크롤)을 한 화면씩 내려가며 찍는다
 * - 날짜에 따라 바뀌는 화면(쿠폰 D-day, 주문번호)은 시계를 고정한다
 */

/** 기준 시각 (KST 2026-12-01 10:00) */
const NOW = new Date("2026-12-01T01:00:00Z")

const routes = Array.from(
  new Set([...fs.readFileSync(path.join(__dirname, "../src/App.tsx"), "utf8").matchAll(/path:\s*"([^"]+)"/g)].map((m) => m[1])),
)
  .filter((r) => r.startsWith("/"))
  .map((r) => r.replace(":productId", "onerain-or-205"))
  // 예전 주소는 /shop/product/camelfton 으로 이동만 한다
  .filter((r) => r !== "/shop/product_view")

/** 상품 상세의 다른 경우 (품절·가격 미정·로고 없는 브랜드) */
const extraRoutes = ["/shop/product/camelfton", "/shop/product/henredo-hrd-210", "/shop/product/onerain-or-102", "/no-such-page"]

const fileName = (route: string) => (route === "/" ? "root" : route.replace(/^\//, "").replace(/[/:]/g, "_"))

/** 그림·글꼴이 모두 그려질 때까지 기다린다 (지연 로딩 이미지는 즉시 불러오게 바꿈) */
async function settle(page: Page) {
  await page.waitForLoadState("networkidle")
  await page.evaluate(async () => {
    document.querySelectorAll("img[loading=lazy]").forEach((img) => ((img as HTMLImageElement).loading = "eager"))
    await document.fonts.ready
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? null : new Promise((r) => { img.addEventListener("load", r, { once: true }); img.addEventListener("error", r, { once: true }) }),
      ),
    )
  })
  await page.waitForLoadState("networkidle")
}

/** 페이지 전체 + 세로로 스크롤되는 안쪽 상자를 한 화면씩 */
async function snap(page: Page, name: string) {
  // 클릭한 항목으로 자동 스크롤된 위치는 매번 조금씩 달라서, 모든 스크롤을 맨 위로 맞춘 뒤 찍는다 (아래쪽은 단계별로 찍음)
  await page.evaluate(() => {
    window.scrollTo(0, 0)
    document.querySelectorAll<HTMLElement>("body *").forEach((el) => { if (el.scrollTop) el.scrollTop = 0 })
  })
  await settle(page)
  const mask = [page.locator("video")]
  await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true, mask })

  const scrollers = await page.evaluate(() => {
    const found: { index: number; steps: number }[] = []
    document.querySelectorAll<HTMLElement>("body *").forEach((el, index) => {
      const s = getComputedStyle(el)
      if (!/(auto|scroll)/.test(s.overflowY)) return
      if (el.clientHeight < 200 || el.scrollHeight <= el.clientHeight + 4) return
      el.dataset.visualScroller = String(found.length)
      found.push({ index, steps: Math.min(10, Math.ceil(el.scrollHeight / el.clientHeight) - 1) })
    })
    return found.map((f) => f.steps)
  })
  for (let i = 0; i < scrollers.length; i++) {
    for (let step = 1; step <= scrollers[i]; step++) {
      await page.evaluate(([i, step]) => {
        const el = document.querySelector<HTMLElement>(`[data-visual-scroller="${i}"]`)!
        el.scrollTop = el.clientHeight * step
      }, [i, step])
      await settle(page)
      await expect(page).toHaveScreenshot(`${name}--scroll${i}-${step}.png`, { mask })
    }
  }
}

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(NOW)
})

test.describe("경로", () => {
  for (const route of [...routes, ...extraRoutes]) {
    test(route, async ({ page }) => {
      if (route === "/onboarding/loading_curation") {
        // 3초 뒤 다음 화면으로 넘어가는 페이지: 타이머를 멈춘 상태로 찍는다
        await page.clock.install({ time: NOW })
      }
      await page.goto(route)
      await expect.poll(async () => (await page.locator("#root").innerText()).trim().length).toBeGreaterThan(0)
      await snap(page, fileName(route))
    })
  }
})

test.describe("상태", () => {
  test("상품 상세: 옵션 서랍 (옵션 선택)", async ({ page }) => {
    await page.goto("/shop/product/camelfton")
    await bottomButton(page, "구매하기").click()
    await chooseProductOptions(page)
    await snap(page, "state_product-options")
  })

  test("상품 상세: 장바구니 담기 확인 창 → 담은 뒤 안내", async ({ page }) => {
    await page.goto("/shop/product/camelfton")
    await bottomButton(page, "장바구니").click()
    await chooseProductOptions(page)
    await bottomButton(page, "장바구니").click()
    await expect(page.getByRole("button", { name: "확인" })).toBeVisible()
    await snap(page, "state_product-cart-confirm")
    await page.getByRole("button", { name: "확인" }).click()
    await snap(page, "state_product-cart-added")
  })

  test("상품 상세: 옵션 없이 구매 → 필수 옵션 안내", async ({ page }) => {
    await page.goto("/shop/product/camelfton")
    await bottomButton(page, "구매하기").click()
    await bottomButton(page, "구매하기").click()
    await snap(page, "state_product-option-error")
  })

  test("상품 목록: 필터 서랍", async ({ page }) => {
    await page.goto("/shop")
    await page.locator("button").filter({ hasText: /^컬러/ }).first().click()
    await page.locator(".MuiDrawer-paper").getByText("옐로우", { exact: true }).click()
    await snap(page, "state_shop-filter")
  })

  test("상품 목록: 정렬 메뉴", async ({ page }) => {
    await page.goto("/shop")
    await page.getByRole("button", { name: /^정렬:/ }).click()
    await expect(page.getByRole("menu")).toBeVisible()
    await snap(page, "state_shop-sort-menu")
  })

  test("상품 목록: 낮은 가격순 + 필터", async ({ page }) => {
    await page.goto("/shop?sort=price_asc&style=" + encodeURIComponent("모던"))
    await expect(page.getByText("상품 2개")).toBeVisible()
    await snap(page, "state_shop-sorted-filtered")
  })

  test("검색: 결과 (낮은 가격순)", async ({ page }) => {
    await page.goto("/search?sort=price_asc&q=" + encodeURIComponent("원레인"))
    await expect(page.getByText(/^검색 결과 \d+개$/)).toBeVisible()
    await snap(page, "state_search-results")
  })

  test("검색: 결과 없음", async ({ page }) => {
    await page.goto("/search?q=" + encodeURIComponent("우주선"))
    await expect(page.getByText(/에 맞는 상품이 없습니다/)).toBeVisible()
    await snap(page, "state_search-empty")
  })

  test("찜: 정렬 메뉴", async ({ page }) => {
    await page.goto("/like?sort=price_desc")
    await page.getByRole("button", { name: /^정렬:/ }).click()
    await expect(page.getByRole("menu")).toBeVisible()
    await snap(page, "state_like-sort-menu")
  })

  test("찜: 브랜드 탭", async ({ page }) => {
    await page.goto("/like?tab=brand")
    await expect(page.getByText("4개의 브랜드")).toBeVisible()
    await snap(page, "state_like-brands")
  })

  test("상품 상세: 브랜드 찜한 상태", async ({ page }) => {
    await page.goto("/shop/product/onerain-or-205")
    await page.getByRole("button", { name: "One Rain 브랜드 찜" }).click()
    await expect(page.getByRole("button", { name: "One Rain 브랜드 찜" })).toHaveAttribute("aria-pressed", "true")
    await snap(page, "state_product-brand-liked")
  })

  test("찜: 품절 제외", async ({ page }) => {
    await page.goto("/like")
    await page.getByRole("checkbox", { name: "품절 제외" }).check()
    await snap(page, "state_like-exclude-soldout")
  })

  test("장바구니: 비어 있음", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("alfuniture:cart:v1", "[]"))
    await page.goto("/cart")
    await snap(page, "state_cart-empty")
  })

  test("주문서: 장바구니에서 넘어온 상품 + 쿠폰 서랍", async ({ page }) => {
    await page.goto("/cart")
    await cartBuyButton(page).click()
    await expect(page).toHaveURL(/\/order$/)
    await snap(page, "state_order")
    await page.getByRole("button", { name: "쿠폰 선택" }).click()
    await page.getByRole("button", { name: "쿠폰을 선택해 주세요" }).click()
    await snap(page, "state_order-coupons")
  })
})
