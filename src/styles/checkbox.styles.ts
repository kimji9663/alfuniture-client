import { FormControl, FormControlLabel } from "@mui/material"
import { styled, useTheme } from "@mui/material/styles"
import { palette, font } from "./tokens"

export const RectCheckbox = styled(FormControl)(() => ({
  "& input": {
    display: "none",
  },
  "& label": {
    padding: "6px 16px",
    border: `1px solid ${palette.gray300}`,
    fontSize: font.size.titleSmall,
    color: palette.gray700,
  },
  "& input:checked + label": {
    border: `1px solid ${palette.ink}`,
    backgroundColor: palette.ink,
    color: palette.white,
  },
}))

export const RectCheckboxNonChecked = styled(FormControl)(() => ({
  "& input": {
    display: "none",
  },
  "& label": {
    padding: "6px 16px",
    border: `1px solid ${palette.gray300}`,
    fontSize: font.size.titleSmall,
    color: palette.gray700,
  },
}))

export const CustomCheckbox = styled("input")(() => {
  const theme = useTheme(); 
  return {
    WebkitAppearance: "none",
    MozAppearance: "none",
    appearance: "none",
    background: palette.gray300,
    cursor: "pointer",
    height: "16px",
    outline: "0",
    width: "16px",

    "&:after": {
      border: `solid ${theme.palette.common.white}`,
      borderWidth: "0 1px 1px 0",
      content: "''",
      display: "block",
      height: "45%",
      left: "35%",
      position: "relative",
      top: "20%",
      transform: "rotate(45deg)",
      width: "25%",
    },

    "&:checked": {
      background: palette.gray900,
    },

    "&:checked:after": {
      display: "block",
    },
  };
});

export const DeliveryCheckBox = styled(FormControl)(() => ({
  margin: "0 0 16px",
  "& > input": {
    display: "none",
  },
  "& > label": {
    display: "flex",
    alignItems: "center",
    padding: "16px",
    height: "84px",
    boxSizing: "border-box",
    border: `1px solid ${palette.gray300}`,
  },
  "& > label svg": {
    color: palette.nearGray.x999999,
  },
  "& > label .price": {
    fontSize: font.size.titleMedium,
  },
  "& > label .additional": {
    fontSize: font.size.titleSmall,
    color: palette.nearGray.x999999,
    letterSpacing: "-0.05rem",
  },
  "& > label .additional > span": {
    color: palette.checkAccent,
  },
  "& input:checked + label": {
    border: `1px solid ${palette.nearGray.x999999}`,
    backgroundColor: palette.ink,
    color: palette.gray50,
  },
  "& input:checked + label svg": {
    color: palette.white,
  }
}))

/** 약관 동의 체크박스 (회원가입·주문서) */
export const AgreeCheckbox = styled(FormControlLabel)(() => ({
  "& > span": {
    color: palette.gray900,
  },
  "& .sub": {
    color: palette.gray700,
  }
}))
