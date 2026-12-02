import { styled } from "@mui/material/styles"
import { Box } from "@mui/material"
import { GridBox } from "../Box"
import { palette, font } from "../../styles/tokens"

export const BrandContainer = styled(GridBox)(() => ({
  gridTemplateColumns: "fit-content(100%) auto",
  borderTop: `1px solid ${palette.gray300}`,
  "&:last-child": {
    borderBottom: `1px solid ${palette.gray300}`
  }
}))

export const BrandImageBox = styled(Box)(() => ({
  position: "relative",
  padding: "1rem 1rem 0 0",
  marginBottom: "1rem",
  borderRight: `1px solid ${palette.gray300}`,
  "& img": {
    aspectRatio: "10 / 10",
    width: "5rem",
    height: "100%",
  },
  "& .rank": {
    position: "absolute",
    bottom: 0,
    width: "1.5rem",
    height: "1.5rem",
    backgroundColor: palette.black,
    color: palette.white,
    fontSize: font.size.titleSmall,
    lineHeight: "16.8px"
  }
}))

export const BrandDetailBox = styled(Box)(() => ({
  width: "100%",
  padding: "16px 8px 16px 18px",
  "& .css-8tddpf-MuiTypography-root": {
    marginBottom: "0.31rem"
  }
}))