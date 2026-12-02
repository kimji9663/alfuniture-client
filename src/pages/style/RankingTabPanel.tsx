import React from "react"
import { Box } from "@mui/material"
import HorizontalRanking  from "../../components/product/HorizontalRanking"
import { Link } from "react-router-dom";
import ListItemType2 from "../../components/product/ListItemType2"
import {rankingProductData} from "../../data"
import { Swiper, SwiperSlide } from "swiper/react"
import { brandRakingSwiperData } from "../../data"
import { ISwiperProps } from "../../components/ISwiperProps"
import { TitleLargeBoldGray9Typography, HeadlineLargeBoldGray6Typography } from "../../components/Typography"
import { palette, font } from "../../styles/tokens"

const brandCollectionSettings:ISwiperProps = {
  loop: true,
  scrollbar: { draggable: true, el: null },
  slidesPerView: 1.05,
}

const RankingTabPanel = () => {

  return (
    <>
      <Box sx={{mt:5}}>
        <Box component={Link} to="/style/ranking"sx={{ textDecoration: "none", color: "inherit" }}>
          <HorizontalRanking data={rankingProductData} title="TOP5 가구랭킹" subTitle="MZ 세대를 위한 가구" discription= "심플한 디자인을 선호하는 MZ세대를 위한 가구"/>
        </Box>
        <Box sx={{mt:"60px", ml:2, mb:2}}>
          <TitleLargeBoldGray9Typography>실시간 인기 브랜드</TitleLargeBoldGray9Typography>
          <Swiper {...brandCollectionSettings}>
          {brandRakingSwiperData.map((item, index) => (
            <SwiperSlide key={index}>
              {({ isActive, isNext, isPrev }) => (
                <Box >
                  <>
                    { isPrev && (
                      <>
                        <Box sx={{ my: 2 , overflow: "hidden", display: "flex", alignItems:"flex-end"}}>
                          <Link to="/style/brand">
                            <Box sx={{ width: "calc(100vw - 48px)", height: "calc(94vw - 48px)",maxHeight:"calc(420px - 48px)", maxWidth:"calc(420px - 48px)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", mr: 2}}>
                              <Box component="img" loading="lazy" src={item.imgsrc} alt="" sx={{ objectFit: "cover", width: "100%", height: "100%" }} />
                              <HeadlineLargeBoldGray6Typography sx={{ fontSize: 40, fontWeight: font.weight.semibold, color: palette.gray50, position: "absolute", zIndex: 100 }}>
                                {item.shopName}
                              </HeadlineLargeBoldGray6Typography>
                            </Box>
                          </Link>
                        </Box>
                        <Box sx={{ width: "calc(100vw - 48px)", maxWidth:"calc(420px - 48px)"}}>
                          {/* 가구리스트 */}
                            {item.productList.map((product: any, index) =>
                              <ListItemType2
                                key={index}
                                id={product.id}
                                imgsrc={product.imgsrc}
                                shopName={product.shopName}
                                modelName={product.modelName}
                                productName={product.productName}
                              />
                            )}
                        </Box>
                      </>
                    )}
                    {isActive && (
                      <>
                        <Box sx={{ my: 2 , overflow: "hidden", display: "flex", alignItems:"flex-end"}}>
                          <Link to="/style/brand">
                            <Box sx={{ width: "calc(100vw - 48px)", height: "calc(94vw - 48px)",maxHeight:"calc(420px - 48px)", maxWidth:"calc(420px - 48px)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", mr: 2}}>
                              <Box component="img" loading="lazy" src={item.imgsrc} alt="" sx={{ objectFit: "cover", width: "100%", height: "100%" }} />
                              <HeadlineLargeBoldGray6Typography>
                                {item.shopName}
                              </HeadlineLargeBoldGray6Typography>
                            </Box>
                          </Link>
                        </Box>
                        <Box sx={{ width: "calc(100vw - 48px)", maxWidth:"calc(420px - 48px)"}}>
                          {/* 가구리스트 */}
                            {item.productList.map((product: any, index) =>
                              <ListItemType2
                                key={index}
                                id={product.id}
                                imgsrc={product.imgsrc}
                                shopName={product.shopName}
                                modelName={product.modelName}
                                productName={product.productName}
                              />
                            )}
                        </Box>
                      </>
                    )}
                    {isNext && (
                      <Box sx={{ my: 2 , overflow: "hidden", display: "flex", alignItems:"flex-end"}}>
                        <Link to="/style/brand">
                          <Box sx={{ width: "calc(100vw - 48px)", height: "calc(94vw - 48px)",maxHeight:"calc(420px - 48px)", maxWidth:"calc(420px - 48px)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", mr: 2}}>
                            <Box component="img" loading="lazy" src={item.imgsrc} alt="" sx={{ objectFit: "cover", width: "100%", height: "100%" }} />
                            <HeadlineLargeBoldGray6Typography>
                              {item.shopName}
                            </HeadlineLargeBoldGray6Typography>
                          </Box>
                        </Link>
                      </Box>
                    )}
                  </>
                </Box>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
        </Box>
      </Box>
    </>
  )
}

export default RankingTabPanel
