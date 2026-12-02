import { styled } from "@mui/material/styles"
import { FormControl } from "@mui/material"
import { font } from "./tokens"

/** 입력칸과 버튼을 한 줄에 (회원가입 인증 요청, 주문서 우편번호 검색) */
export const InputButtonRow = styled(FormControl)(() => ({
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
