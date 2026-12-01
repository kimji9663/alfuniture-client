import { Box, Link,Typography } from "@mui/material"
import { Link as RouterLink } from "react-router-dom"
import { productPathFor } from "../../data/products"
import { FlexAlignItemsCenterBox, GridBox } from "../Box"
import { BoldGray9Typography, Gray7Typography } from "../Typography"

import { ListDetailBoxType2, ListImageBoxType2 } from "./preview.styles"
import { palette, font } from "../../styles/tokens"

export interface PreviewProps {
  id?: number;
  imgsrc?: string;
  like?: boolean;
  likeCount?: number;
  rank?: number;
  shopName: string;
  modelName: string;
  productName: string;
}

const ListItemType2: React.FC<PreviewProps> = ({
  id,
  rank,
  imgsrc,
  shopName,
  modelName,
  productName,
}: PreviewProps) => {
  // 이 상품의 상세 주소 (라우터 링크라 페이지 전체를 새로 불러오지 않음)
  const detailPath = productPathFor({ shopName, modelName, productName })
  
  return (
    <>
      {/* 가로형 상품 리스트 */}
        <GridBox
          sx={{
            gridTemplateColumns: "96px auto",
            borderTop: `1px solid ${palette.gray300}`,
          }}
        >
          <Link component={RouterLink} to={detailPath} underline="none">
            <ListImageBoxType2>
              <img
                src={imgsrc}
                alt="상품이미지"
                loading="lazy"
              />
              {rank !== undefined && (
                <Box sx={{width:"24px", height: "24px", backgroundColor: palette.ink, color:palette.white, position:"absolute", left:0, bottom:0, display:"flex", alignItems:"center", justifyContent:"center"}}>
                  <Typography sx={{ fontSize: font.size.titleSmall, fontWeight: font.weight.bold }}>{rank}</Typography>
                </Box>
              )}
            </ListImageBoxType2>
          </Link>
          <FlexAlignItemsCenterBox>
            <ListDetailBoxType2>
              <Link component={RouterLink} to={detailPath} underline="none">
                <Box>
                  <Box sx={{mb:"5px"}}>
                    <BoldGray9Typography>
                      {shopName}
                    </BoldGray9Typography>
                  </Box>
                  <Gray7Typography>
                    {modelName}
                  </Gray7Typography>
                  <Gray7Typography>
                    {productName}
                  </Gray7Typography>
                </Box>
              </Link>
            </ListDetailBoxType2>
          </FlexAlignItemsCenterBox>
        </GridBox>
    </>
  )
}

export default ListItemType2