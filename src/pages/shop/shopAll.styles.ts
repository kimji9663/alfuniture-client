import { Box } from "@mui/material"
import { styled } from "@mui/material/styles"
import { palette } from "../../styles/tokens"

export const ShopAllList = styled(Box)(() => ({
  display: "flex",
  borderBottom: `1px solid ${palette.gray300}`,

  "& > .middle_category": {
    flex: "1 1 16%",
    display: "flex",
    alignItems: "center",
    justifyContent: "left",
    padding: "16px",
    color: palette.gray700,
  },
  "& > .subdivision": {
    display: "none",
    flex: "1 1 80%",
    alignSelf: "center",
  },
  ".subdivision .MuiList-root": {
    padding: 0,
  },
  ".subdivision .MuiListItem-root:not(:last-child)": {
    borderBottom: `1px solid ${palette.gray300}`,
  },
  ".subdivision .MuiSvgIcon-root": {
    fontSize: ".8rem",
    color: palette.alpha.gray800At50,
  },

  "&.open .middle_category": {
    borderRight: `1px solid ${palette.gray300}`, 
    color: palette.black,
  },
  "&.open .subdivision": {
    display: "block",
  },
})) 