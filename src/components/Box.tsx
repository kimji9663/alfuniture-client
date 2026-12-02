import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";

export const FlexBox = styled(Box)(() => ({
  display: "flex"
}));

export const FlexAlignItemsCenterBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center"
}));

export const FlexCenterCenterBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
}));

export const FlexCenterCenterFullBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100%"
}));

export const FlexSpaceBetweenBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between"
}));

export const FlexSpaceBetweenCenterBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
}));

export const GridBox = styled(Box)(() => ({
  display: "grid"
}));