import { styled } from "@mui/material/styles"
import { Box, ButtonGroup } from "@mui/material"
import { PrimaryButton } from "../../../styles/buttons.styles"
import { palette, font } from "../../../styles/tokens"

export const QnaButton = styled(PrimaryButton)(() => ({
  padding: "1.11rem .5rem",
  fontSize: font.size.titleSmall,
  borderRadius: 0,
}))

export const CustomerService = styled(Box)(() => ({
  "& .title": {
    flex: "0 0 66px", 
    fontSize: font.size.labelMedium, 
    color: palette.gray800, 
    fontWeight: font.weight.bold,
  },
  "& .information": {
    display: "flex", 
    flexWrap: "wrap",
  },
  "& .information > span": {
    margin: "0 20px 4px 0",
    color: palette.gray800, 
    fontSize: font.size.labelMedium,
  },
}))

export const SellerInfomation = styled(Box)(() => ({
  "& .title": {
    flex: "0 0 120px", 
    fontSize: font.size.labelMedium, 
    color: palette.gray700, 
  },
  "& .information": {
    color: palette.gray900, 
    fontSize: font.size.labelMedium,
  },
}))

export const QnaListItem = styled(Box)(() => ({
  marginBottom: "20px",
  border: `1px solid ${palette.gray300}`,
  "& .content": {
    padding: "13px", 
    width: "100%", 
    border: "none", 
    boxSizing: "border-box", 
    fontSize: font.size.labelMedium,
  },
  "& .content.locked": {
    color: palette.gray700, 
  },
  "& .content_info": {
    display: "flex", 
    borderTop: `1px solid ${palette.gray300}`, 
  },
  "& .content_info > div": { 
    flex: "1 1 auto", 
    fontSize: font.size.labelMedium, 
    boxSizing: "border-box",
  },
  "& .content_info .answer": {
    padding: "7px 0", 
    borderRight: `1px solid ${palette.gray300}`, 
    maxWidth: "23%", 
    fontWeight: font.weight.bold,
    textAlign: "center",
  },
  "& .content_info .user_id": {
    padding: "7px 16px", 
    borderRight: `1px solid ${palette.gray300}`, 
    maxWidth: "24%",
  },
  "& .content_info .date": {
    padding: "7px 16px"
  },
}))

export const QnaButtonGroup = styled(ButtonGroup)(() => ({
  "& > button": { 
    padding: "7px 15px", 
    borderColor: palette.gray300, 
    borderRadius: 0, 
    color: palette.gray800, 
    fontSize: font.size.labelMedium 
  },
  "& > .MuiButton-root:hover": {
    borderColor: palette.gray300,
  }
}))