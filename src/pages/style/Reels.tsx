import React from "react";
import { Box } from "@mui/material"
import WhiteTitle from "../../components/title/WhiteTitle"
import NavigationBar from "../../components/NavigationBar"
import { TitleSmallWhiteTypography } from "../../components/Typography"
import { IconSpeechBubble, IconHeartWhite, user_profile } from "../../assets/images/"
import { palette, font } from "../../styles/tokens"

function Reels() {
  return (
    <>
      <Box sx={{display:"flex", position:"relative", minHeight:"calc(100vh - 74px)"}}>
        {/* 압축 영상(720p, 0.5MB) + 로딩 중 포스터. playsInline: iOS에서 전체 화면으로 열리지 않게 */}
        <Box component="video" muted autoPlay loop playsInline poster="/videos/video3-poster.webp" aria-label="모던한 인테리어 디자인 영상" height="100%" width="100%" sx={{ minHeight: "calc(100vh - 74px)", maxHeight: "calc(100vh - 74px)", overflow: "hidden", objectFit: "cover", position: "absolute", top: 0, left: 0 }}>
          <source src="/videos/video3.mp4" type="video/mp4" />
        </Box>
        <Box>
          <WhiteTitle title={["모던한 인테리어 디자인"]}/>
        </Box>
        <Box sx={{position:"fixed", bottom:"74px", backgroundColor: palette.alpha.white0, width: "100%", maxWidth:"420px", p: 2}}>
          <Box sx={{display:"flex", alignItems:"center", mb:2}}>
            <Box component="img" src={user_profile} alt="" sx={{ marginRight: "8px" }}/>
            <TitleSmallWhiteTypography sx={{fontWeight:font.weight.bold}}>
              forebomi
            </TitleSmallWhiteTypography>
          </Box>
          <TitleSmallWhiteTypography sx={{mb:2}}>
            모던하면서 클래식한 인테리어로 바꿨어요
          </TitleSmallWhiteTypography>
          <Box sx={{display:"flex", alignItems:"center", mb:4}}>
            <Box component={IconHeartWhite} sx={{ marginRight: "8px" }}/>
            <TitleSmallWhiteTypography sx={{ marginRight: "24px" }}>235</TitleSmallWhiteTypography>
            <Box component={IconSpeechBubble} sx={{ marginRight: "8px" }}/>
            <TitleSmallWhiteTypography>235</TitleSmallWhiteTypography>
          </Box>
        </Box>
      </Box>
      <NavigationBar/>
    </>
  );
}

export default Reels;
