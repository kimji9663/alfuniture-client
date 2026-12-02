import { Card, ButtonBase } from "@mui/material"
import { styled } from "@mui/material/styles" 
import { palette, font } from "./tokens"

export const DeliveryInfoOrderCard = styled(Card)(() => ({
  marginBottom: "16px",
  borderRadius: 0,
  border: `0.5px solid ${palette.nearGray.x8F8F8F}`, 
  boxShadow: "none", 
  "& .MuiCardHeader-root": {
    padding: "8px 16px",
    borderBottom: `0.5px solid ${palette.nearGray.x8F8F8F}`,
    "& .MuiCardHeader-title": {
      color: palette.gray800,
      fontSize: font.size.titleSmall,
    },
  },
  "& .MuiCardMedia-root": {
    marginRight: "16px",
    flex: "0 0 100px",
  },
  "& .card_content": {
    padding: "16px",
  },
  "& .card_content .state": {
    fontSize: font.size.labelMedium, 
    color: palette.gray900, 
    fontWeight: font.weight.bold,
  },
  "& .card_content .product": {
    display: "flex",
    marginTop: "16px",
  },
  "& .MuiCardActions-root": {
    padding: "16px",
    "& > button": {
      flex: "1 1 auto",
      borderRadius: 0,
      borderColor: palette.nearGray.x8F8F8F,
      color: palette.gray800,
    },
  },
}))

export const MyPageOrderCard = styled(Card)(() => ({
  marginBottom: "24px",
  borderRadius: 0,
  border: `1px solid ${palette.gray300}`, 
  boxShadow: "none", 
  "& .MuiCardHeader-root": {
    padding: "8px 16px",
    borderBottom: `1px solid ${palette.gray300}`,
    "& .MuiCardHeader-title": {
      color: palette.gray800,
      fontSize: font.size.titleSmall,
    },
  },
  "& .MuiCardMedia-root": {
    marginRight: "24px",
    flex: "0 0 100px",
  },
  "& .card_content": {
    padding: "16px",
  },
  "& .card_content .state": {
    fontSize: font.size.labelMedium, 
    color: palette.gray900, 
    fontWeight: font.weight.bold,
  },
  "& .card_content .product": {
    display: "flex",
    marginTop: "16px", 
    "& .delivery": {
      fontSize: ".6rem", 
      fontWeight: font.weight.bold,
    },
    "& .brand": {
      marginTop: "8px", 
      fontSize: font.size.titleSmall, 
      fontWeight: font.weight.bold,
    },
    "& .name": {
      fontSize: font.size.labelMedium,
    },
  },
  "& .MuiCardActions-root": {
    padding: "8px 16px 24px",
    "& > button": {
      flex: "1 1 auto",
      borderRadius: 0,
      borderColor: palette.gray300,
      color: palette.gray800,
    },
  },
}))

export const StyleCard = styled(ButtonBase)(() => ({
  height: "170px",
  backgroundSize: "100% 100%",
  "& .MuiTypography-root": {
    color: palette.white,
    position: "absolute",
    bottom: 10,
    left: 10,
    fontSize: font.size.titleSmall,
    lineHeight: "20px",
    letterSpacing: "-0.25px"
  }
}));

export const StyleCardSelected = styled(ButtonBase)(() => ({
  height: "170px",
  backgroundSize: "100% 100%",
  position: "relative",
  "::after": {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: palette.alpha.black80,
    content: "''"
  },
  "& .title": {
    position: "absolute",
    display: "inline-block",
    zIndex: 1,
    color: palette.white,
    fontSize: font.size.titleSmall,
    lineHeight: "20px",
    letterSpacing: "-0.25px"
  }
}))