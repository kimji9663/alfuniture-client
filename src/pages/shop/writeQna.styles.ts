import { styled } from "@mui/material/styles"
import { Box } from "@mui/material"
import { palette, font } from "../../styles/tokens"

export const ProductInfomation = styled(Box)(() => ({
  display: "flex", 
  alignItems: "center", 
  padding: "16px", 
  background: palette.gray50,
  "& .image": {
    flex: "0 0 56px", 
    display: "flex", 
    alignItems: "center", 
    marginRight: "8px", 
    height: "56px", 
    overflow: "hidden", 
    "& > img": { 
      display: "block", 
      width: "100%",
    }
  },
  "& > .text > p": { 
    color: palette.gray900, 
    fontWeight: font.weight.medium,
  }, 
  "& > .text .brand": { 
    fontSize: font.size.labelMedium,
  }, 
  "& > .text .product": { 
    fontSize: font.size.titleSmall,
  },
}))

export const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
})

export const QnaTextField = styled(Box)(() => ({
  "& > input": {
    marginTop: "16px",
    width: "100%",
    border: `1px solid ${palette.gray400}`,
    background: palette.gray50,
    fontSize: font.size.labelMedium,
    padding: "14px",
    boxSizing: "border-box",
  },
  "& > input + textarea": {
    marginTop: "16px",
    width: "100%",
    border: `1px solid ${palette.gray400}`,
    fontSize: font.size.labelMedium,
    padding: "14px",
    boxSizing: "border-box",
  }
}))

export const QnaImageField = styled(Box)(() => ({
  display: "flex",

  "& > .image_box_wrap": {
    position: "relative",
    width: "25%",
    paddingTop: "25%",
    "& > div": {
      position: "absolute",
      top: 0,
      left: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      background: palette.black,
    },
    "& > div > img": {
      maxWidth: "100%",
      maxHeight: "100%",
    },
    '& > svg': {
      position: 'absolute',
      top: 0,
      right: 0,
      color: palette.white,
      backgroundColor: palette.ink,
    }
  },
  "& > .MuiButtonBase-root": {
    position: "relative",      
    width: "25%",
    padding: "25% 0 0 0",
    borderRadius: 0,
    backgroundColor: palette.ink,
    color: palette.white,
    "&:hover": {
      backgroundColor: palette.ink,
    },
    "& > svg": {
      position: "absolute",
      top: "calc(50% - 8px)",
      left: "calc(50% - 8px)",
    }
  }
}))

export const UploadNotice = styled(Box)(() => ({ 
  fontSize: font.size.labelMedium, 
  color: palette.gray700, 
  "p > span": { 
    color: palette.error 
  } 
}))