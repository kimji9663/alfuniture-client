import { Typography, TypographyProps } from "@mui/material";
import { styled } from "@mui/material/styles";
import { palette, font } from "../styles/tokens"

// 글자 크기·색 단계는 src/styles/tokens.ts (font.size.*, palette.gray*)
// 컴포넌트 이름의 Gray9·Gray8·Gray7 = palette.gray900·gray800·gray700

export const SpanTypography = styled((props: TypographyProps) => (
  <Typography component="span" {...props}>
    {props.children}
  </Typography>
))(() => ({}));

export const BoldTypography = styled(Typography)(() => ({
  fontWeight: font.weight.bold
}));

export const BoldGray9Typography = styled(BoldTypography)(() => ({
  color: palette.gray900,
  fontSize: font.size.titleSmall,
  lineHeight: "1.25rem"
}));

export const ColorInheritTypography = styled(Typography)(() => ({
  color: "inherit"
}));

export const FontSizeInheritTypography = styled(Typography)(() => ({
  fontSize: "inherit"
}));

export const InheritSpanTypography = styled((props: TypographyProps) => (
  <Typography component="span" {...props}>
    {props.children}
  </Typography>
))(({ theme }) => ({
  fontSize: "inherit",
  color: "inherit"
}));

export const InheritTypography = styled(Typography)(() => ({
  fontSize: "inherit",
  color: "inherit"
}));

// 부모의 고정된 크기가 있어야 하고 overflow: hidden이 있어야 한다.
export const EllipsisTypography = styled(Typography)(() => ({
  overflow: "hidden",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis"
}));

export const BreakSpacesTypography = styled(Typography)(() => ({
  wordBreak: "keep-all",
  overflowWrap: "anywhere"
}));

export const BreakAllTypography = styled(Typography)(() => ({
  wordBreak: "break-all",
  overflowWrap: "break-word"
}));

export const PreWrapTypography = styled(Typography)(() => ({
  whiteSpace: "pre-wrap"
}));

export const PreLineTypography = styled(Typography)(() => ({
  whiteSpace: "pre-line"
}));

export const HoverUnderLineSpanTypography = styled((props: TypographyProps) => (
  <Typography component="span" {...props}>
    {props.children}
  </Typography>
))(() => ({
  wordBreak: "break-all",
  cursor: "pointer",
  "&:hover": {
    textDecoration: "underline"
  }
}));

export const LabelMediumRoyalBlueTypography  = styled(Typography)(() => ({
  color: palette.royalBlue,
  fontSize: font.size.labelMedium,
  lineHeight: "13px",
  letterSpacing: "-0.25px",
  borderBottom:`1px solid ${palette.royalBlue}`,
}));


//FFF
export const TitleLargeBoldWhiteUmasquTypography  = styled(BoldTypography)(() => ({
  color: palette.white,
  fontSize: font.size.titleLargeSmall, 
  lineHeight:"23px", 
  position:"absolute", 
  top:"50%", 
  left:"50%", 
  transform: "translate(-50%, -50%)"
}));

export const TitleLargeBoldWhiteTypography  = styled(BoldTypography)(() => ({
  color: palette.white,
  fontSize: font.size.titleLarge,
}));

export const TitleSmallWhiteTypography  = styled(Typography)(() => ({
  color: palette.white,
  fontSize: font.size.titleSmall,
}));


//000
export const HeadlineExtraLargeBoldTypography = styled(BoldTypography)(() => ({
  fontSize: "55px",
}));

export const HeadlineLargeBoldGray6Typography  = styled(BoldTypography)(() => ({
  color: palette.gray50,
  fontSize: "40px",
  position: "absolute",
  zIndex: 100,
}));

export const HeadlineLargeBoldTypography = styled(BoldTypography)(() => ({
  fontSize: font.size.headlineLarge,
}));

export const HeadlineSmallTypography  = styled(Typography)(() => ({
  fontSize: font.size.headlineSmall
}));

export const TitleLargeBoldTypography  = styled(BoldTypography)(() => ({
  fontSize: font.size.titleLarge,
}));

export const TitleMediumTypography  = styled(Typography)(() => ({
  fontSize: font.size.titleMedium,
  letterSpacing: "-0.25px",
}));

export const TitleMediumBoldTypography  = styled(BoldTypography)(() => ({
  fontSize: font.size.titleMedium,
}));

export const TitleSmallTypography  = styled(Typography)(() => ({
  fontSize: font.size.titleSmall,
  letterSpacing: "-0.25px",
}));

export const TitleSmallBoldTypography  = styled(BoldTypography)(() => ({
  fontSize: font.size.titleSmall,
  lineHeight: "20px",
  letterSpacing: "-0.25px",
}));

export const LabelMediumBoldTypography  = styled(BoldTypography)(() => ({
  fontSize: font.size.labelMedium,
  letterSpacing: "-0.25px",
}));


//333
export const Gray9Typography = styled(Typography)(() => ({
  color: palette.gray900,
  fontSize: font.size.titleSmall,
  lineHeight: "1.25rem",
}));

export const HeadlineExtraLargeBoldGray9Typography = styled(BoldTypography)(() => ({
  color: palette.gray900,
  fontSize: "50px",
}));

export const HeadlineExtraLargeGray9Typography = styled(Typography)(() => ({
  color: palette.gray900,
  fontSize: "50px",
  lineHeight: "19px",
}));

export const TitleLargeBoldGray9Typography  = styled(BoldTypography)(() => ({
  color: palette.gray900,
  fontSize: font.size.titleLarge,
}));

export const TitleMediumBoldGray9Typography  = styled(BoldTypography)(() => ({
  color: palette.gray900,
  fontSize: font.size.titleMedium,
  lineHeight: "24px",
  letterSpacing: "0.15px",
}));

export const TitleSmallBoldGray9Typography  = styled(BoldTypography)(() => ({
  color: palette.gray900,
  fontSize: font.size.titleSmall,
  lineHeight: "20px",
  letterSpacing: "-0.25px",
}));

export const TitleSmallGray9Typography  = styled(Typography)(() => ({
  color:palette.gray900,
  fontSize: font.size.titleSmall,
}));

export const LabelMediumGray9ypography = styled(Typography)(() => ({
  color: palette.gray900,
  fontSize: font.size.labelMedium,
  lineHeight: "20px",
  letterSpacing: "-0.25px",
}));

export const LabelMediumBoldGray9Typography  = styled(BoldTypography)(() => ({
  color: palette.gray900,
  fontSize: font.size.labelMedium,
  lineHeight: "20px",
  letterSpacing: "-0.25px",
}));

export const LabelMediumGray9Typography = styled(Typography)(() => ({
  color: palette.gray900,
  fontSize: font.size.labelMedium,
  letterSpacing: "-0.25px",
}));


//666
export const Gray8Typography = styled(Typography)(() => ({
  color: palette.gray800,
  fontSize: font.size.titleSmall,
  lineHeight: "1.25rem",
}));

export const TitleSmallGray8Typography  = styled(Typography)(() => ({
  color: palette.gray800,
  fontSize: font.size.titleSmall,
  lineHeight: "22px",
  letterSpacing: "-0.25px",
}));

export const BoldGray8Typography = styled(BoldTypography)(() => ({
  color: palette.gray800,
  fontSize: font.size.labelMedium
}));

export const LabelMediumGray8Typography = styled(Typography)(() => ({
  color: palette.gray800,
  fontSize: font.size.labelMedium,
  lineHeight: "20px",
  letterSpacing: "-0.25px",
}));

export const LabelMediumBoldGray8Typography = styled(BoldTypography)(() => ({
  color: palette.gray800,
  fontSize: font.size.labelMedium,
  lineHeight: "16px",
  letterSpacing: "-0.25px",
}));

export const LabelSmallGray8Typography  = styled(Typography)(() => ({
  color:palette.gray800,
  fontSize: font.size.labelSmall,
  letterSpacing:"-0.25px", 
}));

export const LabelSmallBoldGray8Typography  = styled(BoldTypography)(() => ({
  color:palette.gray800,
  fontSize: font.size.labelSmall,
  letterSpacing:"0.4px", 
}));


//999

export const TitleSmallGray7Typography  = styled(Typography)(() => ({
  color:palette.gray700,
  fontSize: font.size.titleSmall,
  lineHeight:"20px",
  letterSpacing:"-0.25px", 
}));

export const Gray7Typography = styled(Typography)(() => ({
  color: palette.gray700,
  fontSize: font.size.labelMedium,
  lineHeight: "150%"
}));

export const LabelMediumGray7Typography = styled(Typography)(() => ({
  color: palette.gray700,
  fontSize: font.size.labelMedium,
  letterSpacing: "-0.25px",
}));


























































