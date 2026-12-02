import { CardMedia, IconButton, Link, Paper } from "@mui/material"
import { Link as RouterLink } from "react-router-dom"
import { findProduct, productPathFor } from "../../data/products"
import SoldOutLabel from "./SoldOutLabel"
import { Box } from "@mui/system"
import React from "react"
import { useLikes } from "../../store/likes"
import { FlexSpaceBetweenCenterBox } from "../Box"
import { BoldGray8Typography, BoldGray9Typography, Gray7Typography } from "../Typography"
import { IconLikeOff, IconLikeOn } from "../../assets/images"
import { ColorPalette, PreviewDetailBox } from "./preview.styles"

export interface PreviewProps {
  id: number;
  imgsrc?: string;
  like?: boolean;
  likeCount?: number;
  rank?: number;
  shopName: string;
  modelName: string;
  productName: string;
  price: number;
  colors?: Array<string>;
  /** 첫 화면에 보이는 항목이면 true: 지연 로딩하지 않는다 */
  priority?: boolean;
}

const PreviewItem: React.FC<PreviewProps> = ({
  id,
  imgsrc,
  shopName,
  modelName,
  productName,
  price,
  colors,
  priority = false,
}: PreviewProps) => {
  // 이 상품의 상세 주소 (라우터 링크라 페이지 전체를 새로 불러오지 않음)
  const detailPath = productPathFor({ shopName, modelName, productName })
  const soldOut = !!findProduct({ shopName, modelName, productName })?.soldOut

  // 찜 상태는 전역 스토어(src/store/likes.tsx)에서 읽는다 → 모든 화면에서 같은 값
  const { isLiked, toggleLike } = useLikes()
  const isLike = isLiked({ shopName, modelName, productName })

  const handleClickLike = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    toggleLike({ shopName, modelName, productName, price, colors })
  }

  return (
    <Paper elevation={0} square>
      <Link component={RouterLink} to={detailPath} underline="none">
      <CardMedia
        component="img"
        image={imgsrc}
        width="100%"
        alt="상품이미지"
        loading={priority ? "eager" : "lazy"}
        sx={{
          aspectRatio: "1 / 1",
          opacity: soldOut ? 0.5 : 1,
        }}
      />
      <PreviewDetailBox>
        <FlexSpaceBetweenCenterBox>
          <BoldGray9Typography>
            {shopName}
          </BoldGray9Typography>
          <IconButton aria-label="좋아요" aria-pressed={!!isLike}
            onClick={handleClickLike}
          >
            {isLike ? <IconLikeOn /> : <IconLikeOff />}
          </IconButton>
        </FlexSpaceBetweenCenterBox>
        <Box sx={{mb:1}}>
          <Gray7Typography>
            {modelName}
          </Gray7Typography>
          <Gray7Typography>
            {productName}
          </Gray7Typography>
        </Box>
        <FlexSpaceBetweenCenterBox>
          <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <BoldGray8Typography>
              {/* 목업에 가격이 없는 상품 (검색 결과 등): 0원 대신 "가격 미정" */}
              {price > 0 ? `${Intl.NumberFormat().format(price)} 원` : "가격 미정"}
            </BoldGray8Typography>
            {soldOut && <SoldOutLabel />}
          </Box>
          <ColorPalette
            sx={{
              gridTemplateColumns: `repeat(${colors?.length}, 10px)`
            }}
            columnGap="4px"
          >
            {colors?.map((color: string, idx: number) => (
              <Box
                key={`item-color-${idx}`}
                sx={{
                  width: "10px",
                  height: "10px",
                  backgroundColor: color
                }}
              />
            ))}
          </ColorPalette>
        </FlexSpaceBetweenCenterBox>
      </PreviewDetailBox>
      </Link>
    </Paper>
  )
}

export default PreviewItem