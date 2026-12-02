import React from "react"
import { Typography, Avatar, IconButton, List, ListItem, ListItemAvatar, ListItemButton, ListItemText } from "@mui/material"
import { styled } from "@mui/material/styles"
import { useNavigate } from "react-router-dom"
import { HalfArrow, IconLikeOn } from "../../../assets/images"
import NoData from "../../../components/NoData"
import { brandInfo } from "../../../data/products"
import { useBrandLikes } from "../../../store/brandLikes"
import { palette, font } from "../../../styles/tokens"

const AvatarList = styled(List)(() => ({
  "& > .MuiListItem-root": {
    borderTop: `1px solid ${palette.gray300}`,
  },
  "& .MuiButtonBase-root.Mui-selected": {
    backgroundColor: "transparent",
  },
  "& .MuiTypography-root": {
    color: palette.gray800,
    fontSize: font.size.titleSmall,
  },
}))

/**
 * 찜 목록 > 브랜드 탭: 찜한 브랜드 (최근 찜한 순, src/store/brandLikes.tsx)
 * 줄을 누르면 브랜드 화면, 하트를 누르면 찜 해제
 */
const BrandList = () => {
  const navigate = useNavigate()
  const { items, toggleBrandLike } = useBrandLikes()

  if (items.length === 0) {
    return <NoData message={"찜한 브랜드가 없습니다."} linkText={"브랜드 보러가기"} linkTo={"/style/brand"} />
  }

  return (
    <>
      <Typography sx={{ py: 3, px: 2, fontSize: font.size.titleSmall }}>{items.length + "개의 브랜드"}</Typography>
      <AvatarList sx={{ py: 0 }}>
        {items.map((brand) => (
          <ListItem
            key={brand.key}
            disablePadding
            secondaryAction={
              <IconButton edge="end" aria-label={`${brand.name} 브랜드 찜`} aria-pressed onClick={() => toggleBrandLike(brand.name)}>
                <IconLikeOn aria-hidden="true" />
              </IconButton>
            }
          >
            <ListItemButton onClick={() => navigate("/style/brand")}>
              <ListItemAvatar>
                <Avatar alt={brand.name} src={brandInfo(brand.name).image} />
              </ListItemAvatar>
              <ListItemText primary={brand.name} />
              <HalfArrow aria-hidden="true" />
            </ListItemButton>
          </ListItem>
        ))}
      </AvatarList>
    </>
  )
}

export default BrandList
