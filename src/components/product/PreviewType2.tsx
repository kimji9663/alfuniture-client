import { CardMedia, Link, Paper } from "@mui/material"
import { Link as RouterLink } from "react-router-dom"
import { findProduct, productPathFor } from "../../data/products"
import SoldOutLabel from "./SoldOutLabel"
import { Box } from "@mui/system"
import React from "react"
import { FlexSpaceBetweenCenterBox } from "../Box"
import { BoldGray8Typography, BoldGray9Typography, Gray7Typography } from "../Typography"
import { PreviewDetailBox } from "./preview.styles"
import { font } from "../../styles/tokens"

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
}

const PreviewItem: React.FC<PreviewProps> = ({
  id,
  imgsrc,
  like,
  shopName,
  modelName,
  productName,
  price,
  colors
}: PreviewProps) => {
  // 이 상품의 상세 주소 (라우터 링크라 페이지 전체를 새로 불러오지 않음)
  const detailPath = productPathFor({ shopName, modelName, productName })
  const soldOut = !!findProduct({ shopName, modelName, productName })?.soldOut


  return (
    <Paper elevation={0} square>
      <Link component={RouterLink} to={detailPath} underline="none">
      <CardMedia
        component="img"
        image={imgsrc}
        width="100%"
        alt="상품이미지"
        loading="lazy"
        sx={{
          aspectRatio: "1 / 1.2",
          opacity: soldOut ? 0.5 : 1,
        }}
      />
      <PreviewDetailBox>
        <FlexSpaceBetweenCenterBox>
          <BoldGray9Typography sx={{fontSize:font.size.labelMedium}}>
            {shopName}
          </BoldGray9Typography>
        </FlexSpaceBetweenCenterBox>
        <Box sx={{mb:1}}>
          <Gray7Typography sx={{fontSize:font.size.labelXSmall}}>
            {modelName}
          </Gray7Typography>
          <Gray7Typography sx={{fontSize:font.size.labelXSmall}}>
            {productName}
          </Gray7Typography>
        </Box>
        <FlexSpaceBetweenCenterBox>
          <BoldGray8Typography sx={{fontSize:font.size.labelXSmall}}>
            {Intl.NumberFormat().format(price)} 원
          </BoldGray8Typography>
          {soldOut && <SoldOutLabel />}
        </FlexSpaceBetweenCenterBox>
      </PreviewDetailBox>
      </Link>
    </Paper>
  )
}

export default PreviewItem