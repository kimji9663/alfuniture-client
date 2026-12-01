import { styled } from "@mui/material/styles"
import { Box } from "@mui/material"
import { palette, font } from "../styles/tokens"

export const NaviWrap = styled(Box)(() => ({
  display: "flex",
  alignItems: "stretch",
  position: "sticky",
  bottom: 0,
  width: "100%",
  height: "74px",
  zIndex: 100,

  "& > a, & > button": {
    textTransform: "none",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 0,
    textAlign: "center",
    fontSize: font.size.titleMedium,
  },

  "&.navi > a": {
    flex: "1 1 20%",
    backgroundColor: palette.black,
    color: palette.nearGray.x999999,
    fontSize: ".6rem",
  },  
  "&.navi > a svg": {
    marginBottom: "4px",
    color: palette.nearGray.x999999,
  },

  "&.navi > a.active, &.navi > a.active svg": {
    color: palette.white,
  },

  "&.pair > button": {
    flex: "1 1 50%",
  },  
  "&.single > button": {
    flex: "1 1 auto",
  },
}))

