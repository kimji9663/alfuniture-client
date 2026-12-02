import React from "react"
import { Box, CardHeader, CardMedia, CardActions, Button } from "@mui/material"
import NavigationBar from "../../components/NavigationBar"
import CenterTitle from "../../components/title/CenterTitle"
import { myDeliveryInfo } from "../../data"
import { OutlineButton } from "../../styles/buttons.styles"
import { DeliveryInfoOrderCard } from "../../styles/card.style"
import { IconCircleGray, IconDeliveryCompleted, IconTelGray } from "../../assets/images"
import { LabelSmallBoldGray8Typography, TitleSmallGray9Typography, LabelMediumGray7Typography, LabelMediumGray9Typography, LabelSmallGray8Typography, TitleSmallBoldTypography, TitleSmallGray7Typography } from "../../components/Typography"
import { palette } from "../../styles/tokens"

const centerTitle = ["배송 조회"]

myDeliveryInfo.forEach((info) => {
  info.deliveryData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
});

const DeliveryDetail = () => {

  return (
    <>
      <CenterTitle title={centerTitle}/>
      <Box sx={{ height: "calc(100vh - 131px)", overflow: "auto" }}>
        <Box sx={{ p: 2 }}>
          {
            myDeliveryInfo.map((el, index) => (
              <Box key={index}>
                <DeliveryInfoOrderCard>
                  <CardHeader title={el.date} />
                  <div className="card_content">
                    <p className="state">{el.state}</p>
                    <Box className="product">
                      <CardMedia
                        component="img"
                        height="80"
                        image={el.img}
                        alt="deliveryProduct"
                      />
                      <Box
                        sx={{
                          flex: "1 1 auto",
                          display:"flex",
                          flexDirection:"column",
                          justifyContent:"space-between"
                        }}
                      >
                        <LabelSmallBoldGray8Typography sx={{ minWidth:"65px" }}>빠른배송</LabelSmallBoldGray8Typography>
                        
                        <Box sx={{display:"flex"}}>
                          <TitleSmallGray9Typography sx={{ minWidth:"65px", letterSpacing: "-0.25px", }}>{el.brand}</TitleSmallGray9Typography>
                          <Box>
                            <LabelMediumGray7Typography>{el.optionCode}</LabelMediumGray7Typography>
                            <LabelMediumGray7Typography>{el.name}</LabelMediumGray7Typography>
                          </Box>
                        </Box>
                        
                        <Box sx={{display:"flex", width:"100%"}}>
                          <LabelMediumGray9Typography sx={{ minWidth:"65px"}}>운송장 번호</LabelMediumGray9Typography>
                          <Box sx={{display:"flex", justifyContent:"space-between", width: "100%"}}>
                            <LabelMediumGray7Typography>{el.deliveryNum}</LabelMediumGray7Typography>
                            <Button sx={{borderRadius:0, border:`0.5px solid ${palette.nearGray.xD9D9D9}`, display:"flex", p:"1px 5px", minWidth:"30px", color:palette.gray800}}>
                              <LabelSmallGray8Typography>복사</LabelSmallGray8Typography>
                            </Button>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </div>
                  <CardActions>
                    <OutlineButton>
                      <Box component={IconTelGray} sx={{ marginRight: "5px" }}/>
                      CJ대한통운
                    </OutlineButton>
                  </CardActions>
                </DeliveryInfoOrderCard>
              </Box>
            ))
          }
          
          <Box sx={{ mt: 3, mb: 5 }}>
            {myDeliveryInfo[0].deliveryData.map((item, index) => (
              <Box sx={{ display: "flex" }} key={index}>
                {myDeliveryInfo[0].deliveryData.length === 1 ? (
                  <>
                    <Box sx={{position:"relative"}}>
                      <Box component={IconDeliveryCompleted} sx={{ position: "absolute", top: "4px", left: "-2px" }}/>
                    </Box>
                    <Box sx={{ml: 5}}>
                      <TitleSmallBoldTypography>{item.location + " | " + item.deliveryStatus}</TitleSmallBoldTypography>
                      <TitleSmallBoldTypography>{item.date}</TitleSmallBoldTypography>
                    </Box>
                  </>
                ) : index === 0 ? (
                  <>
                    <Box sx={{position:"relative"}}>
                      <Box sx={{ml:"5.6px", mt:1, minHeight:"60px", borderLeft: `1px solid ${palette.nearGray.xD9D9D9}`}}></Box>
                      <Box component={IconDeliveryCompleted} sx={{ position: "absolute", top: "4px", left: "-2px" }}/>
                    </Box>
                    <Box sx={{ml: 5}}>
                      <TitleSmallBoldTypography>{item.location + " | " + item.deliveryStatus}</TitleSmallBoldTypography>
                      <TitleSmallBoldTypography>{item.date}</TitleSmallBoldTypography>
                    </Box>
                  </>
                  ) : item.deliveryStatus === "배송완료" ? (
                <>
                  <Box sx={{position:"relative"}}>
                    <Box sx={{ml:"5.6px", mt:1, minHeight:"60px", borderLeft: `1px solid ${palette.nearGray.xD9D9D9}`}}></Box>
                    <Box component={IconDeliveryCompleted} sx={{ position: "absolute", top: "4px", left: "-2px" }}/>
                  </Box>
                  <Box sx={{ml: 5}}>
                    <TitleSmallBoldTypography>{item.location + " | " + item.deliveryStatus}</TitleSmallBoldTypography>
                    <TitleSmallBoldTypography>{item.date}</TitleSmallBoldTypography>
                  </Box>
                </>
                ) : index === myDeliveryInfo[0].deliveryData.length - 1 ? (
                  <>
                    <Box sx={{position:"relative"}}>
                      <Box sx={{ml:"5.6px", height: "5px",borderLeft: `1px solid ${palette.nearGray.xD9D9D9}`}}></Box>
                      <Box component={IconCircleGray} sx={{ position: "absolute", top: "4px", left: 0 }}/>
                    </Box>
                    <Box sx={{ml: 5}}>
                      <TitleSmallGray7Typography>{item.location + " | " + item.deliveryStatus}</TitleSmallGray7Typography>
                      <TitleSmallGray7Typography>{item.date}</TitleSmallGray7Typography>
                    </Box>
                  </>
                ) : (
                <>
                  <Box sx={{position:"relative"}}>
                    <Box sx={{ml:"5.6px", minHeight:"60px", borderLeft: `1px solid ${palette.nearGray.xD9D9D9}`}}></Box>
                    <Box component={IconCircleGray} sx={{ position: "absolute", top: "4px", left: 0 }}/>
                  </Box>
                  <Box sx={{ml: 5}}>
                    <TitleSmallGray7Typography>{item.location + " | " + item.deliveryStatus}</TitleSmallGray7Typography>
                    <TitleSmallGray7Typography>{item.date}</TitleSmallGray7Typography>
                  </Box>
                </>
                )}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
      <NavigationBar />
    </>
  )
}

export default DeliveryDetail