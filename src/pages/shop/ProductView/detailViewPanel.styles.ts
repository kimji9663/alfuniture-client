import { styled } from "@mui/material/styles"
import { Box } from "@mui/material"
import { OutlineButton } from "../../../styles/buttons.styles"
import { palette, font } from "../../../styles/tokens"

export const DetailView = styled(Box)(() => ({
  position: "relative",
  overflow: "hidden",
  
  "& img": { 
    display: "block",
    width: "100%",
  }
}))

export const MoreButton = styled(OutlineButton)(() => ({
  padding: "15px 8px",
  borderRadius: 0,
  fontSize: font.size.titleMedium,
}))

export const CoverBox = styled(Box)(() => ({
  padding: "40px 16px 16px",
  position: "absolute", 
  bottom: 0, 
  width: "100%", 
  background: `linear-gradient(${palette.alpha.white0} 0%, ${palette.alpha.white40} 15%, ${palette.alpha.white75} 30%, ${palette.white} 50%)`,
  boxSizing: "border-box",
}))

export const MoreInfomation = styled(Box)(() => ({
  padding: "16px 16px 40px",
  
  "& > button": {
    justifyContent: "space-between",
    padding: "8px",
    borderRadius: 0,
    borderBottom: `1px solid ${palette.gray300}`,
    color: palette.gray900,
    fontSize: font.size.titleSmall,
  }
}))