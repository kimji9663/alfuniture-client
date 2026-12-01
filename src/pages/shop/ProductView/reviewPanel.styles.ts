import { styled } from "@mui/material/styles"
import { Box } from "@mui/material"
import { palette, font } from "../../../styles/tokens"

export const AverageGrade = styled(Box)(() => ({
  textAlign: "center",

  "& .now, & .all": {
    fontWeight: font.weight.medium,
  },
  "& .now": {
    color: palette.ink,
    fontSize: "3rem",
  },
  "& .all": {
    color: palette.gray250,
    fontSize: font.size.headlineLarge,
  },
  "& .grade_star": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  "& .grade_star .MuiSvgIcon-root": {
    width: "18px", 
    height: "18px", 
    color: palette.reviewAccent
  }
}))

export const DetailGrade = styled(Box)(() => ({
  "& > div": {
    display: "flex",
    alignItems: "center",
    marginBottom: "4px",
  },
  "& .grade_number": {
    color: palette.gray700,
    fontSize: font.size.labelMedium,
  },
  "& .grade_pipe": {
    position: "relative",
    display: "block",
    flex: "1 1 auto",
    marginLeft: "4px",
    height: "8px",
    backgroundColor: palette.gray200,
  },
  "& .grade_pipe > span": {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    backgroundColor: palette.ink,
  },
}))

export const PhotoReviewWrap = styled(Box)(() => ({
  marginTop: "16px",
  
  "& .swiper-slide": {
    width: "100px",
    height: "100px",
    overflow: "hidden",
  },
  "& .swiper-slide > img": {
    width: "100%",
  },
}))

export const ReviewerInfo = styled(Box)(() => ({
  "& .nickname_date": {
    display: "flex", 
    alignItems: "center", 
    justifyContent: "space-between",
  },
  "& .nickname_date .nickname": {
    color: palette.black,
    fontSize: font.size.titleSmall, 
    fontWeight: font.weight.bold,
  },
  "& .nickname_date .date": {
    color: palette.black,
    fontSize: font.size.labelMedium,
  },
  "& .grade_star": {
    display: "flex",
    alignItems: "center",
  },
  "& .grade_star .MuiSvgIcon-root": {
    width: "14px", 
    height: "14px", 
    color: palette.ink
  }
}))

export const UserPhotoWrap = styled(Box)(() => ({
  position: "relative", 

  "& .swiper-wrapper": {
    height: "calc(100vw - 32px)",
  },
  "& img": { 
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "100%",
    transform: "translate(-50%, -50%)",
  },
  "& .pagination": {
    position: "absolute", 
    top: 16, 
    right: 12, 
    zIndex: 1, 
    padding: "3px 11px",
    backgroundColor: palette.black, 
    color: palette.white,
    fontSize: font.size.labelMedium,
  }
}))

export const ProductOptions = styled(Box)(() => ({
  "& .title": {
    flex: "0 0 66px", 
    fontSize: font.size.labelMedium, 
    color: palette.gray800, 
    fontWeight: font.weight.bold,
  },
  "& .options": {
    display: "flex", 
  },
  "& .options > span": {
    marginRight: "20px",
    color: palette.gray700, 
    fontSize: font.size.labelMedium,
  },
  "& .hash_tags": {
    display: "flex", 
    flexWrap: "wrap", 
    color: palette.gray700, 
    fontSize: font.size.labelMedium, 
  },
  "& .hash_tags > span": { 
    marginBottom: "8px", 
    marginRight: "8px",
    padding: "2px 4px", 
    border: `1px solid ${palette.gray400}`, 
  }
}))