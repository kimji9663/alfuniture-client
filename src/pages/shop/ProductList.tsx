import React, { MouseEvent, useMemo, useRef, useState } from "react"
import { useSearchParams } from "react-router-dom"
import PreviewItem from "../../components/product/Preview"
import { Box, Button, Typography } from "@mui/material"
import NavigationBar from "../../components/NavigationBar"
import { GridBox } from "../../components/Box"
import LeftTitle from '../../components/title/LeftTitle'
import { FilterContainer, FilterTypeContainer } from "./productList.styles"
import FilterMenu from "./Filters"
import { FilterOption, FilterTypes } from "./Filters/filters"
import { shopProductData } from "../../data"
import { PriceRange, SelectedFilters, filterProducts, isPriceRangeActive, priceSummary } from "./filterProducts"
import { FilterOptionsState, parseFilterParams, toFilterParams } from "./filterParams"
import { useScrollRestoration } from "../../utils/useScrollRestoration"
import { SORT_OPTIONS, SortKey, sortProducts } from "./sortProducts"
import SortMenu from "../../components/SortMenu"
import { PrimaryButton } from "../../styles/buttons.styles"
import { palette, font } from "../../styles/tokens"

const ProductList = () => {
  const title = ["가구"];
  const [filterType, setFilterType] = useState<string>("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // 고른 필터는 주소에 둔다: 상품 상세에 갔다가 돌아와도, 새로 고쳐도, 링크를 공유해도 같은 목록 (filterParams.ts)
  const [searchParams, setSearchParams] = useSearchParams()
  const { options: filterOptions, price: priceRange, sort = "default" } = useMemo(() => parseFilterParams(searchParams), [searchParams])
  // 필터를 바꿀 때마다 기록을 쌓지 않고 교체한다 (뒤로 가기는 필터 단계가 아니라 이전 페이지로). 정렬은 그대로 둔다
  const setFilters = (options: FilterOptionsState, price: PriceRange, nextSort: SortKey = sort) =>
    setSearchParams(toFilterParams({ options, price, sort: nextSort }), { replace: true, preventScrollReset: true, flushSync: true })

  const filterRef = useRef<HTMLDivElement | null>(null);
  // 목록 상자의 스크롤 위치: 상세에서 돌아오면 보던 위치로
  const listRef = useRef<HTMLDivElement | null>(null);
  const onListScroll = useScrollRestoration(listRef);

  // 고른 필터로 목록을 거른다 (같은 분류 안은 OR, 분류끼리는 AND, 가격은 범위)
  const selected: SelectedFilters = Object.fromEntries(
    Object.entries(filterOptions).map(([type, options]) => [type, (options ?? []).map((o) => o.name)]),
  )
  const products = sortProducts(filterProducts(shopProductData, selected, priceRange), sort)
  const isFiltered = Object.values(selected).some((names) => names?.length) || isPriceRangeActive(priceRange)

  const handleOpenFilter = (type: string) => () => {
    setIsFilterOpen(!isFilterOpen);
    setFilterType(type);
  };
  const handleClickShow = (options: FilterOption[], price?: PriceRange) => (event: MouseEvent<HTMLElement>) => {
    setIsFilterOpen(false)
    setFilterType("")
    if (filterType === "가격") setFilters(filterOptions, price ?? {})
    else setFilters({ ...filterOptions, [filterType]: options }, priceRange)
  };

  const resetFilters = () => setFilters({}, {})
  // 정렬을 바꾸면 목록 맨 위부터 보여 준다
  const changeSort = (key: SortKey) => {
    setFilters(filterOptions, priceRange, key)
    if (listRef.current) listRef.current.scrollTop = 0
  }
  const isTypeActive = (type: string) =>
    type === "가격" ? isPriceRangeActive(priceRange) : !!filterOptions[type]?.length
  const getFilterSummary = (type: string) => {
    if (type === "가격") return priceSummary(priceRange) ?? type
    const options = filterOptions[type]
    if (options?.length) {
      return options.length === 1 ? options[0].name : `${options[0].name} 외${options.length - 1}`
    }
    return type
  }

  return (
    <>
      <LeftTitle title={title} showSearch />
      <Box ref={listRef} onScroll={onListScroll} sx={{ height: "calc(100vh - 131px)", overflow: "auto" }}>
        <FilterContainer ref={filterRef}>
          <FilterTypeContainer>
            {Object.keys(FilterTypes).map((type, idx) => (
              <Button
                key={`filter-type-${idx}`}
                variant={(isTypeActive(type) || filterType === type) ? 'contained' : 'outlined'}
                onClick={handleOpenFilter(type)}
              >
                {getFilterSummary(type)}
              </Button>
            ))}
          </FilterTypeContainer>
        </FilterContainer>
        <FilterMenu
          open={isFilterOpen}
          filterOptions={filterOptions ?? {}}
          priceRange={priceRange}
          type={filterType}
          clickShowProduct={handleClickShow}
        />
        {/* 필터를 걸면 왼쪽에 결과 수, 오른쪽에 필터 초기화 + 정렬 */}
        <Box sx={{ px: 2, pt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {isFiltered ? (
            <Typography sx={{ fontSize: font.size.titleSmall, color: palette.gray900 }} aria-live="polite">
              상품 {products.length}개
            </Typography>
          ) : <span />}
          <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {isFiltered && (
              <Button onClick={resetFilters} sx={{ fontSize: font.size.titleSmall, color: palette.gray700, p: 0, minWidth: 0 }}>
                필터 초기화
              </Button>
            )}
            <SortMenu value={sort} options={SORT_OPTIONS} onChange={changeSort} />
          </Box>
        </Box>
        {products.length > 0 ? (
          <Box padding='1.5rem 1rem'>
            <GridBox
              sx={{
                gridTemplateColumns: '1fr 1fr'
              }}
              columnGap='0.5rem'
              rowGap='1.5rem'
            >
              {products.map((product, index) =>
                <PreviewItem
                  key={`product-${product.id}`}
                  priority={index < 4}
                  id={product.id}
                  imgsrc={product.imgsrc}
                  shopName={product.shopName}
                  modelName={product.modelName}
                  productName={product.productName}
                  price={product.price}
                  colors={product.colors}
                />
              )}
            </GridBox>
          </Box>
        ) : (
          // 조건에 맞는 상품이 없을 때
          <Box sx={{ p: 2, mt: 6, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Typography sx={{ fontWeight: font.weight.bold, mb: 1 }}>조건에 맞는 상품이 없습니다.</Typography>
            <Typography sx={{ fontSize: font.size.titleSmall, color: palette.gray700, mb: 3 }}>필터를 바꾸거나 초기화해 보세요.</Typography>
            <PrimaryButton onClick={resetFilters} sx={{ width: "100%", height: "52px" }}>필터 초기화</PrimaryButton>
          </Box>
        )}
      </Box>
      <NavigationBar />
    </>
  )
}
export default ProductList
