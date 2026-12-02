import { Page, expect, test } from "@playwright/test"
import { collectPageErrors } from "./helpers"

/** 상품 목록 필터를 주소에 유지 (src/pages/shop/filterParams.ts) */

const ALL = ["원레인 4인용 소파", "알프든 옐로우소파", "제임스리 아트체어", "HC 아트 우든체어"]
const shown = async (page: Page) => {
  const visible: string[] = []
  for (const name of ALL) if (await page.getByText(name, { exact: true }).isVisible()) visible.push(name)
  return visible
}
const filterButton = (page: Page, label: RegExp | string) => page.locator("button").filter({ hasText: label }).first()
const drawer = (page: Page) => page.locator(".MuiDrawer-paper")
async function applyOptions(page: Page, type: string, options: string[]) {
  await filterButton(page, new RegExp(`^${type}`)).click()
  for (const o of options) await drawer(page).getByText(o, { exact: true }).click()
  await drawer(page).getByRole("button", { name: "제품 보러가기" }).click()
  await expect(drawer(page)).toBeHidden()
}
const search = (page: Page) => new URL(page.url()).searchParams

test.describe("필터 상태를 주소에 유지", () => {
  test("필터 적용 → 주소에 반영 → 상품 상세 → 뒤로: 필터와 목록 그대로", async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto("/shop")
    await applyOptions(page, "컬러", ["레드"])
    await applyOptions(page, "재질", ["가죽/인조가죽"])
    expect(search(page).getAll("color")).toEqual(["레드"])
    expect(search(page).getAll("material")).toEqual(["가죽/인조가죽"])
    expect(await shown(page)).toEqual(["제임스리 아트체어"])

    await page.getByRole("link").filter({ hasText: "제임스리 아트체어" }).first().click()
    await expect(page.getByRole("heading", { level: 1, name: "제임스리 아트체어" })).toBeVisible()
    await page.getByRole("button", { name: "뒤로 가기" }).click() // 상세 화면의 뒤로 버튼 (navigate(-1))

    await expect(page).toHaveURL(/\/shop\?/)
    await expect(filterButton(page, /^레드$/)).toBeVisible()
    await expect(filterButton(page, /^가죽\/인조가죽$/)).toBeVisible()
    await expect(page.getByText("상품 1개")).toBeVisible()
    expect(await shown(page)).toEqual(["제임스리 아트체어"])
    errors.expectNone()
  })

  test("새로 고침해도 그대로, 가격 범위 포함", async ({ page }) => {
    await page.goto("/shop")
    await filterButton(page, /^가격$/).click()
    await page.getByLabel("최소 가격").fill("200000")
    await page.getByLabel("최대 가격").fill("1500000")
    await drawer(page).getByRole("button", { name: "제품 보러가기" }).click()
    expect(search(page).get("min")).toBe("200000")
    expect(search(page).get("max")).toBe("1500000")

    await page.reload()
    await expect(filterButton(page, "20만~150만원")).toBeVisible()
    expect(await shown(page)).toEqual(["알프든 옐로우소파", "제임스리 아트체어"])
  })

  test("주소로 바로 열면 필터 적용 (링크 공유), 다시 열면 서랍에 선택 표시", async ({ page }) => {
    await page.goto("/shop?style=" + encodeURIComponent("모던"))
    await expect(filterButton(page, /^모던$/)).toBeVisible()
    expect(await shown(page)).toEqual(["원레인 4인용 소파", "제임스리 아트체어"])
    // 서랍을 열면 주소의 옵션이 선택된 태그로 보인다 (FilterTypes의 원래 객체로 연결됐는지)
    await filterButton(page, /^모던$/).click()
    await expect(drawer(page).getByText("모던", { exact: true })).toHaveCount(2) // 위쪽 선택 태그 + 목록 항목
  })

  test("필터 초기화 → 주소의 쿼리도 비워짐", async ({ page }) => {
    await page.goto("/shop?color=" + encodeURIComponent("옐로우"))
    await expect(page.getByText("상품 1개")).toBeVisible()
    await page.getByRole("button", { name: "필터 초기화" }).click()
    await expect(page).toHaveURL(/\/shop$/)
    expect(await shown(page)).toEqual(ALL)
  })

  test("필터를 바꿔도 기록이 쌓이지 않는다: 뒤로 가기는 이전 페이지로", async ({ page }) => {
    await page.goto("/home")
    await page.goto("/shop") // 기록: /home → /shop
    await applyOptions(page, "컬러", ["레드"])
    await applyOptions(page, "스타일", ["모던"])
    await page.goBack()
    await expect(page).toHaveURL(/\/home$/)
  })

  test("잘못된 주소: 모르는 값은 무시하고 전체 목록, 오류 없음", async ({ page }) => {
    const errors = collectPageErrors(page)
    await page.goto("/shop?color=" + encodeURIComponent("없는색") + "&min=abc&size=L")
    await expect(page.getByText(ALL[0], { exact: true })).toBeVisible()
    expect(await shown(page)).toEqual(ALL)
    await expect(page.getByText(/상품 \d+개/)).toHaveCount(0) // 걸린 필터 없음
    errors.expectNone()
  })
})

/** 상품 목록의 스크롤 상자 (페이지가 아니라 안쪽 상자가 스크롤된다) */
const listScrollTop = (page: Page, set?: "bottom") =>
  page.evaluate((set) => {
    const el = Array.from(document.querySelectorAll<HTMLElement>("div")).find(
      (d) => getComputedStyle(d).overflowY === "auto" && d.scrollHeight > d.clientHeight + 4,
    )
    if (!el) throw new Error("스크롤 상자 없음")
    if (set === "bottom") {
      el.scrollTop = el.scrollHeight
      el.dispatchEvent(new Event("scroll"))
    }
    return el.scrollTop
  }, set)

test.describe("목록 스크롤 위치 복원", () => {
  // 상품이 4개뿐이라 화면을 낮춰 스크롤이 생기게 한다
  test.use({ viewport: { width: 420, height: 560 } })

  test("스크롤한 위치에서 상세로 갔다가 돌아오면 같은 위치", async ({ page }) => {
    await page.goto("/shop")
    await expect(page.getByText("HC 아트 우든체어", { exact: true })).toBeAttached()
    const top = await listScrollTop(page, "bottom")
    expect(top).toBeGreaterThan(100)

    await page.getByRole("link").filter({ hasText: "HC 아트 우든체어" }).first().click()
    await expect(page.getByRole("heading", { level: 1, name: "HC 아트 우든체어" })).toBeVisible()
    await page.getByRole("button", { name: "뒤로 가기" }).click()

    await expect(page.getByText("HC 아트 우든체어", { exact: true })).toBeVisible()
    expect(Math.abs((await listScrollTop(page)) - top)).toBeLessThanOrEqual(1)
  })

  test("새로 들어오면(뒤로 가기가 아니면) 맨 위에서 시작", async ({ page }) => {
    await page.goto("/shop")
    await expect(page.getByText("HC 아트 우든체어", { exact: true })).toBeAttached()
    await listScrollTop(page, "bottom")
    await page.goto("/home")
    await page.goto("/shop") // 새 기록 항목 (뒤로 가기가 아님)
    await expect(page.getByText("원레인 4인용 소파", { exact: true })).toBeVisible()
    expect(await listScrollTop(page)).toBe(0)
  })
})
