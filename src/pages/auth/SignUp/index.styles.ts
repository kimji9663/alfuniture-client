import { styled } from "@mui/material/styles"
import { Step, Box } from "@mui/material"
import { palette, font } from "../../../styles/tokens"

export const StepBar = styled(Step)<{ active?: boolean }>(
  ({ active }) => ({
    backgroundColor: palette.gray250,
    width: "100%",
    height: 1,
    ...(active && {
      backgroundColor: palette.black,
    }),
  }),
)

export const CountBox = styled(Box)(() => ({
  position: "absolute",
  top: "17px",
  right: 0,
  color: palette.signUpError,
  fontSize: font.size.titleSmall,
}))
