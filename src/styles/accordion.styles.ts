import { Accordion } from "@mui/material"
import { styled } from "@mui/material/styles" 
import { palette, font } from "./tokens"

export const OrderInfoAccordionMenu = styled(Accordion)(() => ({
  margin: "0 16px",
  boxShadow: "none",
  // borderBottom: "1px solid #dadada",
  "&.Mui-expanded": {
    margin: "0 16px",
  },
  "&:before": {
    backgroundColor: "transparent",
  },
  "& .MuiAccordionSummary-root": {
    padding: 0,
    borderBottom: `1px solid ${palette.gray300}`,
    "&.Mui-expanded": {
      minHeight: 0,
    },
    "& > div": {
      margin: "16px 0",
      justifyContent: "space-between",
    },
    "& > div.Mui-expanded": {
      margin: "16px 0",
    },
    "& p": {
      color: palette.gray700,
    },
    "& .title, & .total_amount": {
      color: palette.gray900,
      fontWeight: font.weight.bold,
    },
  },
  "& .MuiAccordionDetails-root": {
    padding: "16px 0",
    borderTop: `1px solid ${palette.gray900}`,
  }
}))

export const OrderAccordionMenu = styled(Accordion)(() => ({
  margin: "16px 16px 0",
  boxShadow: "none",
  borderBottom: `1px solid ${palette.gray300}`,
  "&.Mui-expanded": {
    margin: "16px 16px 0",
  },
  "&:before": {
    backgroundColor: "transparent",
  },
  "& .MuiAccordionSummary-root": {
    padding: 0,
    "&.Mui-expanded": {
      minHeight: 0,
    },
    "& > div": {
      margin: "16px 0",
      justifyContent: "space-between",
    },
    "& > div.Mui-expanded": {
      margin: "16px 0",
    },
    "& p": {
      color: palette.gray700,
    },
    "& .title, & .total_amount": {
      color: palette.gray900,
      fontWeight: font.weight.bold,
    },
  },
  "& .MuiAccordionDetails-root": {
    padding: "8px 0 16px",
    borderTop: `1px solid ${palette.gray900}`,
  }
}))