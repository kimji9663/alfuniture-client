import React, { useState, } from "react"
import { Box, Button } from "@mui/material"
import { IconReviewStarBlackSmall, IconReviewStarGraySmall } from "../../assets/images/"
import { useNavigate } from "react-router-dom"
import { RectCheckboxNonChecked } from "../../styles/checkbox.styles"
import { reviewData } from "../../data"
import NoData from "../../components/NoData"
import NavigationBar from "../../components/NavigationBar"
import { TitleSmallBoldGray9Typography, LabelMediumGray7Typography, TitleSmallGray7Typography, LabelMediumBoldGray8Typography} from "../../components/Typography"
import { palette } from "../../styles/tokens"

const ReviewList: React.FC = () => {
  const [myReviewList, setMyReviewList] = useState(reviewData)
  
  const renderStarIcons = (score: number) => {
    const maxScore = 5; // 최대 점수
    const filledStars = Math.min(score, maxScore);
    const emptyStars = maxScore - filledStars;

    return (
      <>
        {[...Array(filledStars)].map((_, index) => (<Box component={IconReviewStarBlackSmall} key={index} sx={{ marginRight: "4px" }}/>))}
        {[...Array(emptyStars)].map((_, index) => (<IconReviewStarGraySmall key={index} />))}
      </>
    );
  };

  const handleDelete = (index: number) => {
    const updatedList = [...myReviewList];
    updatedList.splice(index, 1);
    setMyReviewList(updatedList);
  };

  const navigate = useNavigate()
  
  const goToModifyReview = () => {
    navigate("/mypage/modify_review")
  }
  
  return (
    <>
      {myReviewList.length > 0 ? (
        <>
        <Box sx={{px:2, pt:6, pb:0}}>
          <LabelMediumGray7Typography sx={{lineHeight: "20px"}}>작성한 리뷰({myReviewList.length})</LabelMediumGray7Typography>
          {myReviewList.map((review, index) => (
            <Box key={index} sx={{pt:2}}>  
            <Box sx={{border:`1px solid ${palette.gray300}`, display:"flex", justifyContent:"space-between", p:2, alignItems:"center", mb:3}}>
              <Box>
                <TitleSmallBoldGray9Typography sx={{mb:"4px", letterSpacing: "0.1px"}}>{review.brand}</TitleSmallBoldGray9Typography>
                <LabelMediumGray7Typography sx={{mb:1, lineHeight: "18px"}}>{review.optionCode + " " + review.name}</LabelMediumGray7Typography>
                {renderStarIcons(review.score)}
              </Box>
              <Box sx={{display:"flex"}}>
                <img src={review.img} alt="" />
              </Box>
            </Box>
            <TitleSmallBoldGray9Typography sx={{mb:1}}>상품 태그</TitleSmallBoldGray9Typography>
            <Box sx={{mb:2}}>
              {review.tagList.map((el, index) => (
                <RectCheckboxNonChecked key={index} sx={{ mr: 1, mb: 1 }}>
                  <input
                    type="checkbox"
                    id={`check_${index}`}
                  />
                  <label htmlFor={`check_${index}`}>{el.name}</label>
                </RectCheckboxNonChecked>
              ))}
            </Box>
            <TitleSmallBoldGray9Typography sx={{mb:1}}>상품 후기</TitleSmallBoldGray9Typography>
            <Box sx={{backgroundColor:palette.gray100, display:"flex", py:3, px:2}}>
              <TitleSmallGray7Typography>{review.contents}</TitleSmallGray7Typography>
            </Box>
            <Box sx={{borderBottom:`1px solid ${palette.gray300}`, pt:3, pb:"36px", display:"flex", alignItems:"center", justifyContent:"center"}}>
              <Button sx={{borderRadius:0, border:`1px solid ${palette.gray300}`, py:"13px", px:"43px", mr:2, color:palette.gray800}} onClick={() => goToModifyReview()}>
                <LabelMediumBoldGray8Typography>수정</LabelMediumBoldGray8Typography>
              </Button>
              <Button sx={{borderRadius:0, border:`1px solid ${palette.gray300}`, py:"13px", px:"43px", color:palette.gray800}} onClick={() => handleDelete(index)}>
                <LabelMediumBoldGray8Typography>삭제</LabelMediumBoldGray8Typography>
              </Button>
            </Box>
          </Box>
          ))}
        </Box>
        <NavigationBar/>
        </>
      ):(
        <NoData message={"작성한 리뷰가 없습니다."} linkText={"홈으로 가기"} linkTo={"/"} insideTheTab={true}/>
      )}
      
    </>
  )
}
export default ReviewList