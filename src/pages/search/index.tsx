import React, { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { Box, IconButton, InputBase, Typography } from "@mui/material"
import BackButton from "../../components/title/BackButton"
import NavigationBar from "../../components/NavigationBar"
import PreviewItem from "../../components/product/Preview"
import SortMenu from "../../components/SortMenu"
import { GridBox } from "../../components/Box"
import { IconX } from "../../assets/images"
import { PRODUCTS } from "../../data/products"
import { SORT_OPTIONS, SortKey, parseSortKey, sortProducts } from "../shop/sortProducts"
import { normalizeQuery, searchProducts } from "./searchProducts"
import { useScrollRestoration } from "../../utils/useScrollRestoration"
import { palette, font } from "../../styles/tokens"

/** 입력이 멈춘 뒤 주소에 반영하기까지 (입력할 때마다 주소를 바꾸지 않도록) */
const URL_DELAY_MS = 300

/**
 * 상품 검색 (/search?q=소파&sort=price_asc)
 * - 전체 상품 카탈로그(src/data/products.ts)에서 상품명·브랜드명·모델명으로 찾는다
 * - 입력하는 대로 결과가 바뀐다. 검색어·정렬은 주소에도 남겨서 상세에 갔다 와도 그대로
 */
const Search = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const urlQuery = searchParams.get("q") ?? ""
  const sort = parseSortKey(searchParams.get("sort"))

  // 입력칸은 화면 상태로 바로 그린다 (한글 조합 중에 주소를 바꾸면 입력이 끊길 수 있어서)
  const [query, setQuery] = useState(urlQuery)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const writeUrl = (q: string, s: SortKey) => {
    const next = new URLSearchParams()
    const nq = normalizeQuery(q)
    if (nq) next.set("q", nq)
    if (s !== "default") next.set("sort", s)
    // flushSync: React Router v7은 주소 변경을 transition으로 늦게 그려서, 정렬을 바꾸면 잠깐 이전 순서가 보인다 → 바로 그린다
    setSearchParams(next, { replace: true, preventScrollReset: true, flushSync: true })
  }

  // 입력이 멈추면 주소에 반영 (기록은 교체: 뒤로 가기는 이전 화면으로)
  useEffect(() => {
    if (normalizeQuery(query) === urlQuery) return
    const timer = setTimeout(() => writeUrl(query, sort), URL_DELAY_MS)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  const results = useMemo(() => sortProducts(searchProducts(PRODUCTS, query), sort), [query, sort])
  const hasQuery = normalizeQuery(query) !== ""

  const listRef = useRef<HTMLDivElement | null>(null)
  const onListScroll = useScrollRestoration(listRef)

  const clear = () => {
    setQuery("")
    writeUrl("", sort)
    inputRef.current?.focus()
  }

  return (
    <>
      {/* 검색 입력줄: 뒤로 가기 + 입력칸 + 지우기 */}
      <Box
        component="form"
        role="search"
        onSubmit={(e: React.FormEvent) => {
          e.preventDefault()
          writeUrl(query, sort)
          inputRef.current?.blur() // 모바일 키보드 닫기
        }}
        sx={{ display: "flex", alignItems: "center", height: "41px", p: "8px 16px 8px 16px", gap: "8px", borderBottom: `1px solid ${palette.gray300}` }}
      >
        <BackButton onClick={() => navigate(-1)} />
        <InputBase
          inputRef={inputRef}
          autoFocus={!urlQuery}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="상품명, 브랜드, 모델명"
          inputProps={{ "aria-label": "상품 검색", enterKeyHint: "search", type: "search" }}
          sx={{ flex: 1, fontSize: font.size.titleMedium, color: palette.gray900, "& input::-webkit-search-cancel-button": { display: "none" } }}
        />
        {query && (
          <IconButton aria-label="검색어 지우기" onClick={clear} sx={{ p: "4px" }}>
            <IconX aria-hidden="true" />
          </IconButton>
        )}
      </Box>

      <Box ref={listRef} onScroll={onListScroll} sx={{ height: "calc(100vh - 131px)", overflow: "auto" }}>
        {!hasQuery ? (
          <Typography sx={{ mt: 8, textAlign: "center", fontSize: font.size.titleSmall, color: palette.gray700 }}>
            찾고 싶은 상품을 입력해 주세요
          </Typography>
        ) : results.length === 0 ? (
          <Box sx={{ mt: 8, px: 2, textAlign: "center" }} aria-live="polite">
            <Typography sx={{ fontWeight: font.weight.bold, mb: 1 }}>
              &lsquo;{normalizeQuery(query)}&rsquo;에 맞는 상품이 없습니다.
            </Typography>
            <Typography sx={{ fontSize: font.size.titleSmall, color: palette.gray700 }}>
              단어를 줄이거나 다른 이름으로 찾아보세요.
            </Typography>
          </Box>
        ) : (
          <>
            <Box sx={{ px: 2, pt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography sx={{ fontSize: font.size.titleSmall, color: palette.gray900 }} aria-live="polite">
                검색 결과 {results.length}개
              </Typography>
              <SortMenu
                value={sort}
                options={SORT_OPTIONS}
                onChange={(key) => {
                  writeUrl(query, key)
                  if (listRef.current) listRef.current.scrollTop = 0
                }}
              />
            </Box>
            <Box padding="1.5rem 1rem">
              <GridBox sx={{ gridTemplateColumns: "1fr 1fr" }} columnGap="0.5rem" rowGap="1.5rem">
                {results.map((p, index) => (
                  <PreviewItem
                    key={p.id}
                    id={index}
                    priority={index < 4}
                    imgsrc={p.imgsrc}
                    shopName={p.shopName}
                    modelName={p.modelName}
                    productName={p.productName}
                    price={p.price}
                    colors={p.colors}
                  />
                ))}
              </GridBox>
            </Box>
          </>
        )}
      </Box>
      <NavigationBar />
    </>
  )
}

export default Search
