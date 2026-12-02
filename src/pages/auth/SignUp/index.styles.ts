import { styled } from "@mui/material/styles"
import { Step, Box, FormControl } from "@mui/material"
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

export const VerificationRequestWrap = styled(FormControl)(() => ({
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

export const CountBox = styled(Box)(() => ({
  position: "absolute",
  top: "17px",
  right: 0,
  color: palette.signUpError,
  fontSize: font.size.titleSmall,
}))
