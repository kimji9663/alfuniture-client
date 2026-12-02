import { styled } from "@mui/material/styles"
import { palette, font } from "../styles/tokens"

// <main> 랜드마크: 스크린리더가 본문으로 바로 이동할 수 있다 (div와 레이아웃 동일)
export const ContentWrap = styled("main")({
    position: "relative",
    maxWidth: "420px",
    minHeight: "100vh",
    margin: "auto",
    backgroundColor: palette.white,
    borderLeft: `1px solid ${palette.nearGray.xF5F5F5}`,
    borderRight: `1px solid ${palette.nearGray.xF5F5F5}`,
})

export const PageTitle = styled("h2")({
    margin: "0 1rem",
    paddingTop: "1rem",
    borderBottom: `1px solid ${palette.skyBlue}`,
    color: palette.skyBlue,
    fontSize: font.size.headlineSmall,
    fontWeight: font.weight.bold,
})