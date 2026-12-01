import { styled } from "@mui/material/styles"
import { Box } from "@mui/material"
import { PrimaryButton } from "../../../styles/buttons.styles"
import { palette, font } from "../../../styles/tokens"

export const ProductMainInfo = styled(Box)(() => ({
  marginBottom: "23px",
  "& > .product_brand": {
    display: "flex", 
    alignItems: "center", 
    justifyContent: "space-between",
  },
  "& > .product_brand .brand_name": {
    fontSize: font.size.labelMedium,
    color: palette.gray800,
  },

  "& > .product_title": {
    display: "flex", 
    alignItems: "center",
  },
  "& > .product_title > p, & > .product_title > h1": {
    color: palette.gray900,
    fontWeight: font.weight.bold,
  },
  "& > .product_title .color_info": {
    display: "flex",
    alignItems: "center",
    marginLeft: "24px",
    padding: "2px 8px",
    background: palette.nearGray.xF1F1F1,
  },
  "& > .product_title .color_info .text": {
    marginRight: "4px",
    fontSize: font.size.labelMedium,
    fontWeight: font.weight.bold,
    color: palette.gray800,
  },
  "& > .product_title .color_info .color": {
    width: "10px",
    height: "10px",
    marginLeft: "4px",
  },
  "& > .product_price": {
    marginTop: "8px",

    "& .price": {
      color: palette.gray900,
      fontSize: font.size.titleSmall,
      fontWeight: font.weight.bold,
    },
    "& .fee": {
      marginLeft: "8px", 
      color: palette.gray700, 
      fontSize: font.size.labelMedium,
    },
  },
  "& > .product_delivery": {
    display: "flex",
    justifyContent: "space-between",
    "& > .MuiBox-root": {
      flex: "1 1 50%",
    },
    ".delivery_title": {
      color: palette.gray900, 
      fontSize: font.size.titleSmall,
    },
    ".delivery_info": {
      marginTop: "5px",
    },
    ".delivery_info > span": {
      fontSize: font.size.labelMedium,
    }
  }
}))

export const ProductViewTabs = styled(Box)(() => ({
  borderBottom: `1px solid ${palette.gray200}`, 
  borderColor: "divider",
  ".MuiTab-root": {
    color: palette.gray700,
  },
  ".MuiTab-root.Mui-selected": { 
    color: palette.gray900, 
    fontWeight: font.weight.bold, 
  },
  ".MuiTabs-indicator": { 
    height: "1px", 
    backgroundColor: palette.gray900 
  },
}))

export const OrderButton = styled(PrimaryButton)(() => ({
  padding: ".825rem .5rem",
  fontSize: font.size.titleSmall,
  borderRadius: 0,
}))

export const ViewTitle = styled(Box)(() => ({
  color: palette.black,
  fontSize: font.size.titleSmall,
  fontWeight: font.weight.bold,
  "& > span": {
    color: palette.gray600,
    fontWeight: font.weight.regular,
  },
}))

