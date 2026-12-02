import React, { useState } from "react"
import { useBrandLikes } from "../../store/brandLikes"
import NavigationBar from "../../components/NavigationBar"
import { jamesLee } from "../../assets/images/brand"
import { IconHeartBig, IconHeartBigRed } from "../../assets/images"
import { IconButton, Box, Tabs, Tab } from "@mui/material"
import DetailViewPanel from "./DetailViewPanel"
import BrandShopPanel from "./BrandShopPanel"
import {RectCheckboxNonChecked} from "../../styles/checkbox.styles"
import {profileTagData} from "../../data"
import { ScrollToTop } from "../../components/ScrollToTop"
import { TabPanel, TabProps } from "../../components/Tabs"
import { LabelMediumGray9ypography, HeadlineSmallTypography } from "../../components/Typography"
import { palette, font } from "../../styles/tokens"

const Profile = () => {
  const [tabValue, setTabValue] = useState(0)
  // 브랜드 찜 (James Lee). 저장되어 찜 목록 브랜드 탭에도 보인다
  const { isBrandLiked, toggleBrandLike } = useBrandLikes()
  const isLike = isBrandLiked("James Lee")
  const handleLikeTab = (event:React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue)
  }
  const handleClickLike = () => toggleBrandLike("James Lee")
  ScrollToTop();
  return (
    <>
      <Box component="img" src={jamesLee} alt="James Lee 프로필 사진" sx={{ width: "100vw", maxWidth: "420px" }}/>
      <Box sx={{mt: 3, ml: 2, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        <Box>
          <HeadlineSmallTypography>James Lee</HeadlineSmallTypography>
          <LabelMediumGray9ypography>노르웨이 출신의 작가</LabelMediumGray9ypography>
        </Box>
        <Box sx={{ mr: 2}}>
          
          {/* 예전에는 아이콘이 반대였다 (찜하지 않았는데 빨간 하트) */}
          <IconButton aria-label="James Lee 브랜드 찜" aria-pressed={isLike}
            onClick={handleClickLike}
          >
            {isLike ? <IconHeartBigRed /> : <IconHeartBig />}
          </IconButton>
        </Box>
      </Box>
      <Box sx={{my:4}}>
      {profileTagData.map((el) => (
          <RectCheckboxNonChecked key={el.id} sx={{ ml: 1, mb: 1 }}>
            <input
              type="checkbox"
              id={`check_${el.id}`}
            />
            <label htmlFor={`check_${el.id}`}>{el.name}</label>
          </RectCheckboxNonChecked>
        ))}
      </Box>
      <Box sx={{ 
          borderBottom: 1, 
          borderColor: "divider",
          ".MuiTab-root.Mui-selected": { color: palette.gray900, fontWeight: font.weight.bold },
          ".MuiTabs-indicator": { height: "1px", backgroundColor: palette.gray900 },
        }}>
          <Tabs 
            value={tabValue}
            variant="fullWidth" 
            onChange={handleLikeTab} 
            aria-label="main category"
          >
            <Tab label="프로필" {...TabProps(0)} />
            <Tab label="브랜드샵" {...TabProps(1)} />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          <DetailViewPanel/>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <BrandShopPanel/>
        </TabPanel>
      
      <NavigationBar/>
    </>
  )
}

export default Profile
