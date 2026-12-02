import React, { useMemo, useRef } from "react"
import { useSearchParams } from "react-router-dom"
import { Box, Tabs, Tab } from "@mui/material"
import NavigationBar from "../../../components/NavigationBar"
import {TabPanel, TabProps} from "../../../components/Tabs"
import ProductList from "./ProductList"
import BrandList from "./BrandList"
import TitleOneLine from "../../../components/title/TitleOneLine"
import { palette } from "../../../styles/tokens"
import { LikeFilters, parseLikeParams, toLikeParams } from "./likeParams"
import { useScrollRestoration } from "../../../utils/useScrollRestoration"

const title = ["Like"];
const Like = () => {
  // 탭·카테고리·품절 제외는 주소에 둔다: 상품 상세·브랜드 화면에 갔다가 돌아와도 그대로 (likeParams.ts)
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => parseLikeParams(searchParams), [searchParams])
  // 기록을 쌓지 않고 교체한다 (뒤로 가기는 이전 페이지로).
  // flushSync: React Router v7은 주소 변경을 transition으로 늦게 그려서, 체크박스가 잠깐 이전 상태로 보였다가 바뀐다 → 바로 그린다
  const update = (next: Partial<LikeFilters>) => {
    setSearchParams(toLikeParams({ ...filters, ...next }), { replace: true, preventScrollReset: true, flushSync: true })
    // 정렬을 바꾸면 목록 맨 위부터
    if (next.sort && next.sort !== filters.sort && scrollRef.current) scrollRef.current.scrollTop = 0
  }

  const tabValue = filters.tab === "brand" ? 1 : 0
  const handleLikeTab = (event:React.SyntheticEvent, newValue: number) => {
    update({ tab: newValue === 1 ? "brand" : "product" })
  }

  // 스크롤 상자의 위치: 상세에서 돌아오면 보던 위치로
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const onScroll = useScrollRestoration(scrollRef)

  return (
    <>
      <TitleOneLine title={title}/>
      <Box ref={scrollRef} onScroll={onScroll} sx={{ height: "calc(100vh - 138px)", overflow: "auto" }}>
        <Box sx={{ 
          borderBottom: 1, 
          borderColor: "divider",
          ".MuiTab-root.Mui-selected": { color: palette.gray900 },
          ".MuiTabs-indicator": { height: "1px", backgroundColor: palette.gray900 },
        }}>
          <Tabs 
            value={tabValue}
            variant="fullWidth" 
            onChange={handleLikeTab} 
            aria-label="main category"
          >
            <Tab label="상품" {...TabProps(0)} />
            <Tab label="브랜드" {...TabProps(1)} />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          <ProductList categories={filters.categories} hideSoldOut={filters.hideSoldOut} sort={filters.sort} onChange={update} />
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <BrandList />
        </TabPanel>
      </Box>
      <NavigationBar />
    </>
  )
}
export default Like