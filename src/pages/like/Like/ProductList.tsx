import React from "react"
import { Link } from "react-router-dom"
import { Box, FormControlLabel, Typography } from "@mui/material"
import SortMenu from "../../../components/SortMenu"
import { LIKE_SORT_OPTIONS, sortLiked } from "./likeSort"
import List from "./List"
import { CustomCheckbox } from "../../../styles/checkbox.styles"
import {styleTypes} from "../../../data/index"
import {RectCheckbox} from "../../../styles/checkbox.styles"
import { LikeFilters, toggleCategory } from "./likeParams"
import { PrimaryButton } from "../../../styles/buttons.styles"
import { useLikes, catalogEntry } from "../../../store/likes"
import { isSoldOut } from "../../../data/products"
import { palette, font } from "../../../styles/tokens"

const itemList = styleTypes.map(style => ({
  id: (styleTypes.indexOf(style) + 1).toString(),
  name: style.name,
}));

interface ProductListProps {
  /** 고른 카테고리 이름. 비어 있으면 "전체" (주소에서 읽은 값, likeParams.ts) */
  categories: string[]
  hideSoldOut: boolean
  sort: LikeFilters["sort"]
  /** 바뀐 값만 넘긴다 */
  onChange: (next: Partial<Pick<LikeFilters, "categories" | "hideSoldOut" | "sort">>) => void
}

const ProductList = ({ categories, hideSoldOut, sort, onChange }: ProductListProps) => {
  const isAllChecked = categories.length === 0
  const message = "상품이 없습니다."
  const linkText = "홈으로 가기"
  const linkTo = "/home"

  // 찜 목록은 전역 스토어에서 (최근 찜한 순). 이미지·카테고리는 카탈로그에서 찾는다
  const { items: likedItems } = useLikes()
  const likedProducts = likedItems.map((p, index) => {
    const entry = catalogEntry(p.key)
    return {
      id: index,
      key: p.key,
      imgsrc: entry?.imgsrc ?? "",
      like: true,
      shopName: p.shopName,
      modelName: p.modelName,
      productName: p.productName,
      price: p.price,
      colors: p.colors ?? [],
      likeCount: 0,
      name: entry?.category ?? "",
      soldOut: isSoldOut(entry?.id),
    }
  })
  const filteredStyles = sortLiked(
    (isAllChecked ? likedProducts : likedProducts.filter((style) => categories.includes(style.name)))
      .filter((p) => !(hideSoldOut && p.soldOut)),
    sort,
  )

  // 카테고리를 모두 고르거나 모두 끄면 "전체"로 (toggleCategory)
  const handleCheckFilterItem = (e: React.ChangeEvent<HTMLInputElement>, name: string) => {
    onChange({ categories: toggleCategory(categories, name, e.currentTarget.checked) })
  }

  const handleToggleIsAllChecked = () => onChange({ categories: [] })

  return (
    <>
      <Box sx={{
        p: 2,
        overflow: "auto",
        whiteSpace: "nowrap",
        ".MuiFormControl-root:first-of-type": {
          ml: 0
        }
      }}
      >
        <RectCheckbox key={`all`} sx={{ ml: 1 }}>
          <input
            type="checkbox"
            id={`check_all`}
            onChange={handleToggleIsAllChecked}
            checked={isAllChecked}
          />
          <label htmlFor={`check_all`}>전체</label>
        </RectCheckbox>
        {itemList.map((el) => (
          <RectCheckbox key={el.name} sx={{ ml: 1 }}>
            <input
              type="checkbox"
              id={el.name}
              onChange={e => handleCheckFilterItem(e, el.name)}
              checked={!isAllChecked && categories.includes(el.name)}
            />
            <label htmlFor={el.name}>{el.name}</label>
          </RectCheckbox>
        ))}
      </Box>
      <Box
        sx={{
          mt: 3,
          mx: 2,
          pb: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: `1px solid ${palette.gray300}`,
        }}
      >
        <FormControlLabel
          control={
            <CustomCheckbox
              type="checkbox"
              sx={{ marginLeft: "12px", marginRight: "8px" }}
              checked={hideSoldOut}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange({ hideSoldOut: e.target.checked })}
            />
          }
          label="품절 제외"
        />
        {/* 예전 "최근 찜한 순 ⇅" 버튼 자리 그대로 (MUI 기본 여백 유지) */}
        <SortMenu value={sort} options={LIKE_SORT_OPTIONS} onChange={(key) => onChange({ sort: key })} compact={false} />
      </Box>
      <Box>
        {filteredStyles.length !== 0 ? (
          <List data={filteredStyles} />
        ) : (
          // 데이터가 없을 때 렌더링
          <Box sx={{ p: 1, mt: 6, display: "flex", alignItems: "center", flexDirection: "column", justifyContent: "center", boxSizing: 'border-box' }}>
            <Typography sx={{ fontWeight: font.weight.bold, mb: 2 }}>{message}</Typography>
            <Box component={Link} to={linkTo} sx={{ width: "100%" }}>
              <PrimaryButton sx={{color: palette.white, borderRadius: 0, height: "60px", width: "100%", mb:5 }}>
              {linkText}
              </PrimaryButton>
            </Box>
          </Box>
        )}
      </Box>
    </>
  )
}

export default ProductList
