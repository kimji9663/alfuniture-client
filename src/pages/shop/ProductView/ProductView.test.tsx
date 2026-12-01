import React from "react"
import { render, screen } from "@testing-library/react"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import ProductView from "."
import PreviewItem from "../../../components/product/Preview"
import { CartProvider } from "../../../store/cart"
import { LikesProvider } from "../../../store/likes"

const renderAt = (path: string) =>
  render(
    <CartProvider>
      <LikesProvider>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path="/shop/product/:productId" element={<ProductView />} />
          </Routes>
        </MemoryRouter>
      </LikesProvider>
    </CartProvider>,
  )

beforeEach(() => window.localStorage.clear())

it("URL의 상품을 보여 준다 (이름·브랜드·가격·색상·이미지)", () => {
  renderAt("/shop/product/onerain-or-205")
  expect(screen.getByRole("heading", { level: 1, name: "원레인 4인용 소파" })).toBeInTheDocument()
  expect(screen.getAllByText("One Rain").length).toBeGreaterThan(0)
  expect(screen.getByText("3,230,000원")).toBeInTheDocument()
  expect(screen.getByText("3 COLOR")).toBeInTheDocument()
  expect(screen.getByRole("img", { name: "원레인 4인용 소파" })).toBeInTheDocument()
  expect(document.title).toBe("원레인 4인용 소파 | Alfuniture")
})

it("다른 상품 ID면 다른 상품", () => {
  renderAt("/shop/product/henredo-hrd-0152")
  expect(screen.getByRole("heading", { level: 1, name: "릴렉스 체어 (3colors)" })).toBeInTheDocument()
  expect(screen.getByText("4,834,000원")).toBeInTheDocument()
})

it("목업에 가격이 없으면 '가격 미정'이고 구매 버튼 비활성", () => {
  renderAt("/shop/product/onerain-or-102")
  expect(screen.getByText("가격 미정")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "장바구니" })).toBeDisabled()
  expect(screen.getByRole("button", { name: "구매하기" })).toBeDisabled()
})

it("없는 상품 ID면 404", () => {
  renderAt("/shop/product/no-such-product")
  expect(screen.getByRole("heading", { name: "페이지를 찾을 수 없어요" })).toBeInTheDocument()
})

it("상품 카드는 그 상품의 상세 주소로 링크한다", () => {
  render(
    <LikesProvider>
      <MemoryRouter>
        <PreviewItem id={0} shopName="One Rain" modelName="[3Color] OR-205" productName="원레인 4인용 소파" price={3230000} />
      </MemoryRouter>
    </LikesProvider>,
  )
  expect(screen.getByRole("link")).toHaveAttribute("href", "/shop/product/onerain-or-205")
})

it("품절 상품: 가격과 '품절' 표시, 장바구니·구매 버튼 비활성", () => {
  renderAt("/shop/product/henredo-hrd-210")
  expect(screen.getByRole("heading", { level: 1, name: "1인 모던 쇼파" })).toBeInTheDocument()
  expect(screen.getByText("6,790,000원")).toBeInTheDocument()
  expect(screen.getByText(/지금은 구매할 수 없어요/)).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "장바구니" })).toBeDisabled()
  expect(screen.getByRole("button", { name: "품절" })).toBeDisabled()
})

it("품절 상품 카드에는 '품절' 표시, 아닌 상품에는 없음", () => {
  render(
    <LikesProvider>
      <MemoryRouter>
        <PreviewItem id={0} shopName="Henredo" modelName="[22s] HRD-210" productName="1인 모던 쇼파 " price={6790000} />
        <PreviewItem id={1} shopName="One Rain" modelName="[3Color] OR-205" productName="원레인 4인용 소파" price={3230000} />
      </MemoryRouter>
    </LikesProvider>,
  )
  expect(screen.getAllByTestId("sold-out")).toHaveLength(1)
})
