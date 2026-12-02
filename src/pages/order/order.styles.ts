import { styled } from "@mui/material/styles"
import { Box, List } from "@mui/material"
import { palette, font } from "../../styles/tokens"

export const OrderTitle = styled(Box)(() => ({
  color: palette.gray900,
  fontSize: font.size.titleMedium,
  fontWeight: font.weight.bold,
}))

/** 아바타·아이콘이 있는 선택 목록 (쿠폰 선택, 결제 카드 선택) */
export const AvatarList = styled(List)(() => ({
  padding: 0,
  '& > .MuiButtonBase-root.Mui-selected': {
    backgroundColor: 'transparent',
  },
  '& .MuiTypography-root': {
    color: palette.gray800,
    fontSize: font.size.titleSmall,
  },
}))
