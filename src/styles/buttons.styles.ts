import { styled } from "@mui/material/styles"
import { Button } from "@mui/material"
import { palette } from "./tokens"

export const PrimaryButton = styled(Button)(() => ({
  backgroundColor: palette.black,
  color: palette.white,
  "&:hover": {
    backgroundColor: palette.black,
  },
  "&[disabled]": {
    color: palette.alpha.white36,
  },
}))

export const PrimaryLightButton = styled(Button)(() => ({
  backgroundColor: palette.gray200,
  color: palette.black,
  "&:hover": {
    backgroundColor: palette.gray200,
  }
}))

export const SecondaryButton = styled(Button)(() => ({
  backgroundColor: palette.ink,
  color: palette.white,
  "&:hover": {
    backgroundColor: palette.ink,
  }
}))

export const OutlineButton = styled(Button)(() => ({
  border: `1px solid ${palette.gray900}`,
  color: palette.gray900,
  "&:hover": {
    borderColor: palette.gray900,
  },
  "&[disabled]": {
    borderColor: palette.alpha.black26,
  },
}))