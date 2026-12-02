import { styled } from "@mui/material/styles"
import { FlexCenterCenterFullBox } from "../../components/Box"
import { palette, font } from "../../styles/tokens"

export const LoadingBox = styled(FlexCenterCenterFullBox)(() => ({
  flexDirection: "column",
  rowGap: "2rem",
  height: "100vh",
  "& .MuiCircularProgress-root": {
    color: palette.gray300,
  },
  "& .MuiTypography-root": {
    color: palette.gray300,
    fontSize: font.size.titleLarge,
    fontWeight: font.weight.medium,
    lineHeight: "1.75rem",
    textAlign: "center"
  }
}))