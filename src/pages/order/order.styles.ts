import { styled } from "@mui/material/styles"
import { Box, FormControl, FormControlLabel } from "@mui/material"
import { palette, font } from "../../styles/tokens"

export const OrderTitle = styled(Box)(() => ({
  color: palette.gray900,
  fontSize: font.size.titleMedium,
  fontWeight: font.weight.bold,
})) 

export const SearchZipcodeWrap = styled(FormControl)(() => ({
  display: "flex",
  flexDirection: "row",
  height: "56px",

  "& > .MuiBox-root, & .MuiButtonBase-root": {
    flex: "1 1 auto",
  },
  "& > .MuiBox-root": {
    marginRight: "1rem",
  },
  "& .MuiInputBase-root": {
    width: "100%",
  },
  "& .MuiInputBase-root > input": {
    fontSize: font.size.titleSmall,
  },
  "& .MuiButtonBase-root": {
    padding: 0,
    borderRadius: 0,
    fontSize: font.size.titleSmall,
  },
}))

export const AgreeCheckbox = styled(FormControlLabel)(() => ({
  "& > span": {
    color: palette.gray900,
  },
  "& .sub": {
    color: palette.gray700,
  }
}))