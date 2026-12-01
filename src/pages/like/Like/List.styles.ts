import { Box, ListItemButton } from "@mui/material"
import { styled } from "@mui/material/styles"
import { FlexSpaceBetweenBox } from "../../../components/Box"
import { palette, font } from "../../../styles/tokens"

export const FilterContainer = styled(Box)(() => ({
  display: "block",
  padding: "0.5rem 0",
  borderTop: `1px solid ${palette.nearGray.xDDDDDD}`,
  borderBottom: `1px solid ${palette.nearGray.xDDDDDD}`,
}))

export const FilterButton = styled(ListItemButton)(() => ({
  padding: "0.5rem 1rem",
  "&:hover": {
    backgroundColor: "inherit"
  },
  "& .MuiTypography-root": {
    width: "100%",
  }
}))

export const FilterTypeContainer = styled(FlexSpaceBetweenBox)(() => ({
  padding: "0.5rem 1rem",
  "& .MuiButton-root": {
    borderRadius: 0,
    padding: ".375rem 1rem",
    fontSize: font.size.titleSmall,
    lineHeight: "1.1875rem"
  },
  "& .MuiButton-contained": {
    color: palette.white,
    backgroundColor: palette.black,
    "&:hover": {
      backgroundColor: palette.black
    }
  },
  "& .MuiButton-outlined": {
    color: palette.gray700,
    borderColor: palette.gray300,
    "&:hover": {
      // color: "#000",
      backgroundColor: palette.gray300,
      border: `1px solid ${palette.gray300}`
    }
  }
}))