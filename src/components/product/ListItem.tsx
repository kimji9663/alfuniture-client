import { Box, IconButton, Link } from "@mui/material"
import { Link as RouterLink } from "react-router-dom"
import { findProduct, productPathFor } from "../../data/products"
import SoldOutLabel from "./SoldOutLabel"
import { FlexAlignItemsCenterBox, FlexSpaceBetweenCenterBox, GridBox } from "../Box"
import { BoldGray8Typography, BoldGray9Typography, Gray7Typography } from "../Typography"
import { PreviewProps } from "./Preview"
import { ListDetailBox, ListImageBox } from "./preview.styles"
import { IconLikeOff, IconLikeOn } from "../../assets/images"
import { useLikes } from "../../store/likes"
import { palette } from "../../styles/tokens"

const ListItem: React.FC<PreviewProps> = ({
  imgsrc,
  likeCount,
  shopName,
  modelName,
  productName,
  price,
  colors
}: PreviewProps) => {
  // 이 상품의 상세 주소 (라우터 링크라 페이지 전체를 새로 불러오지 않음)
  const detailPath = productPathFor({ shopName, modelName, productName })
  const soldOut = !!findProduct({ shopName, modelName, productName })?.soldOut
  // 찜 상태는 전역 스토어(src/store/likes.tsx)에서 읽는다 → 모든 화면에서 같은 값
  const { isLiked, toggleLike } = useLikes()
  const isLike = isLiked({ shopName, modelName, productName })
  const handleClickLike = (event: any) => {
    toggleLike({ shopName, modelName, productName, price, colors })
  }
  return (
    <>
      {/* 가로형 상품 리스트 */}
        <GridBox
          sx={{
            gridTemplateColumns: "119px auto",
            borderTop: `1px solid ${palette.gray300}`,
            "&:last-child": {
              borderBottom: `1px solid ${palette.gray300}`
            }
          }}
        >
          <Link component={RouterLink} to={detailPath} underline="none">
            <ListImageBox>
              <img
                src={imgsrc}
                alt="상품이미지"
                loading="lazy"
                style={soldOut ? { opacity: 0.5 } : undefined}
              />
            </ListImageBox>
          </Link>
          <FlexAlignItemsCenterBox>
            <ListDetailBox>
              <Link component={RouterLink} to={detailPath} underline="none">
                <Box>
                  <BoldGray9Typography>
                    {shopName}
                  </BoldGray9Typography>
                  <Gray7Typography>
                    {modelName}
                  </Gray7Typography>
                  <Gray7Typography>
                    {productName}
                  </Gray7Typography>
                </Box>
              </Link>
              <FlexSpaceBetweenCenterBox>
                <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <BoldGray8Typography>
                    {Intl.NumberFormat().format(price)} 원
                  </BoldGray8Typography>
                  {soldOut && <SoldOutLabel />}
                </Box>
                <FlexAlignItemsCenterBox flexDirection={"row"}>
                  <IconButton aria-label="좋아요" aria-pressed={!!isLike}
                    onClick={handleClickLike}
                  >
                    {isLike ? <IconLikeOn /> : <IconLikeOff />}
                  </IconButton>
                  <Gray7Typography>
                    {likeCount}
                  </Gray7Typography>
                </FlexAlignItemsCenterBox>
              </FlexSpaceBetweenCenterBox>
            </ListDetailBox>
          </FlexAlignItemsCenterBox>
        </GridBox>
    </>
  )
}

export default ListItem