import { styled } from "@mui/material/styles"
import { Box } from "@mui/material"
import { palette } from "../../../styles/tokens"

export const SnsLogin = styled(Box)(() => ({
  textAlign: "center",
  "& .MuiButtonBase-root": {
    margin: "0 8px",
    width: "52px",
    color: palette.white,
  },
}))