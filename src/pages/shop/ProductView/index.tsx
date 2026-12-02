import { Global } from "@emotion/react"
import React, { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Tabs, Tab, Box, IconButton, Divider, Typography, ButtonGroup } from "@mui/material"
import { NaviWrap } from "../../../components/navigationbar.styles"
import { SecondaryButton, PrimaryButton } from "../../../styles/buttons.styles"
import { ProductMainInfo, OrderButton, ProductViewTabs } from "./index.styles"
import { IconLikeOff, IconLikeOn } from "../../../assets/images"
import { BasicModal } from "../../../styles/modal.styles"
import NoTitle from "../../../components/title/NoTitle"
import DetailViewPanel from "./DetailViewPanel"
import ReviewPanel from "./ReviewPanel"
import PersonalQnaPanel from "./PersonalQnaPanel"
import OrderSelector, { OptionSelection, isSelectionComplete } from "./OrderSelector"
import BrandButton from "../../../components/BrandButton"
import { NewCartItem, useCart } from "../../../store/cart"
import type { OrderState } from "../../order/Order"
import { won } from "../../../utils/pricing"
import { useLikes } from "../../../store/likes"
import { Product, brandInfo, getProduct } from "../../../data/products"
import NotFound from "../../NotFound"
import SoldOutLabel from "../../../components/product/SoldOutLabel"
import { palette } from "../../../styles/tokens"


const globalStyle = {
  ".MuiModal-root": {
    maxWidth: "420px",
    margin: "auto",

    ".MuiBackdrop-root": {
      maxWidth: "420px",
      margin: "auto",
    },
    ".MuiDrawer-paper": {
      maxWidth: "420px",
      margin: "auto",
    },
  },
  "#basic-menu.MuiModal-root": {
    maxWidth: "none",
  }
}

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

const viewProps = (index: number) => {
  return {
    id: `view-tab-${index}`,
    "aria-controls": `view-tabpanel-${index}`,
  }
}

const ViewTabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`view-tabpanel-${index}`}
      aria-labelledby={`view-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box>
          {children}
        </Box>
      )}
    </div>
  )
}

/** 상품 상세 본문: 카탈로그 상품(item)을 그린다 */
const ProductDetail = ({ item }: { item: Product }) => {
  const navigate = useNavigate()
  // 장바구니·주문에 넘길 상품 정보
  const product = {
    productId: item.id,
    shopName: item.shopName,
    modelName: item.modelName,
    productName: item.productName,
    price: item.price,
    deliveryCharge: item.deliveryCharge,
  }
  // 목업에 가격이 없는 상품은 "가격 미정", 품절 상품은 "품절"로 보여 주고 구매를 막는다
  const priced = item.price > 0
  const purchasable = priced && !item.soldOut
  const brandData = { ...brandInfo(item.shopName), isLiked: false }

  useEffect(() => {
    document.title = `${item.productName} | Alfuniture`
    return () => {
      document.title = "Alfuniture"
    }
  }, [item.productName])
  const [tabValue, setTabValue] = useState(0)
  const { isLiked, toggleLike } = useLikes()
  const isLike = isLiked(product)
  const [optionOpen, setOptionOpen] = useState(false)
  const [selection, setSelection] = useState<OptionSelection>({ colors: [], option: null })
  const [modalOpen, setModalOpen] = useState(false)
  const [modalType, setModalType] = useState("")
  const { addItem } = useCart()
  const addingRef = useRef(false)
  // 옵션 서랍을 붙일 스크롤 영역 (하단 버튼은 이 밖에 있음)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const selectComplete = isSelectionComplete(selection)

  // 지금 고른 옵션으로 만든 주문 상품 (장바구니 담기·바로 구매 공통)
  const selectedItem = (): NewCartItem => ({
    ...product,
    option1: selection.colors.map((c) => c.name).join("/"),
    option2: selection.option?.name ?? null,
    count: 1,
  })

  const goToCart = (event: React.MouseEvent) => {
    if (optionOpen) {
      // 필수 옵션이 모두 선택 되었는지 체크 후
      if (selectComplete) {
        // 장바구니로 이동하시겠습니까? 모달 띄움
        addingRef.current = false // 새 담기 확인 창마다 다시 허용
        setModalType("cart")
        setModalOpen(true)
      } else {
        // 필수 옵션 체크 에러
        setModalType("error")
        setModalOpen(true)
      }
    }
    setOptionOpen(true)
  }

  const goToOrder = () => {
    if (optionOpen) {
      // 필수 옵션이 모두 선택 되었는지 체크 후 주문하기 이동
      if (selectComplete) {
        // 바로 구매: 장바구니를 거치지 않고 이 상품만 주문서로 넘긴다
        const state: OrderState = { source: "buyNow", item: selectedItem() }
        navigate("/order", { state })
      } else {
        // 필수 옵션 체크 에러
        setModalType("error")
        setModalOpen(true)
      }
    }
    setOptionOpen(true)
  }

  const handleClickLike = (event: React.MouseEvent) => {
    toggleLike({ ...product, colors: item.colors })
  }

  const handleViewTab = (event:React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue)
  }

  const toggleDrawer = (val:boolean) => {
    setOptionOpen(val)
  }

  const handleClose = () => {
    setModalOpen(false)
  }

  const handleAddCart = () => {
    // "확인"을 빠르게 두 번 눌러도 한 번만 담는다 (화면이 "담았습니다"로 바뀌기 전 두 번째 클릭 방지)
    if (!selectComplete || addingRef.current) return
    addingRef.current = true
    addItem({
      ...selectedItem(),
    })
    // 담은 뒤 결과 안내 (계속 쇼핑 / 장바구니로 이동)
    setOptionOpen(false)
    setModalType("added")
  }

  return (
    <>
      <Global styles={globalStyle} />
      <NoTitle/>
      <Box ref={contentRef} sx={{ height: "calc(100vh - 74px)", overflow: "auto" }}>
        {/* LCP 요소: 우선 로드. 상품마다 원본 크기가 달라 360:458 비율 상자에 채워 레이아웃 밀림 방지 */}
        <Box sx={{ "& > img": { width: "100%", height: "auto", aspectRatio: "360 / 458", objectFit: "cover", display: "block" } }}>
          <img src={item.imgsrc} alt={item.productName} width={360} height={458} {...{ fetchpriority: "high" }} />
        </Box>
        <Box sx={{ p: 2 }}>
          <ProductMainInfo>
            <Box className="product_brand">
              <Typography className="brand_name">{item.shopName}</Typography>
              <IconButton aria-label="좋아요" aria-pressed={!!isLike}
                onClick={handleClickLike}
              >
                {isLike ? <IconLikeOn /> : <IconLikeOff />}
              </IconButton>
            </Box>
            <Box className="product_title">
              <Typography component="h1">{item.productName}</Typography>
              {item.colors.length > 0 && (
                <Box className="color_info" aria-label={`${item.colors.length}가지 색상`}>
                  <Box component="span" className="text">{item.colors.length} COLOR</Box>
                  {item.colors.map((c) => (
                    <Box key={c} component="span" className="color" sx={{ backgroundColor: c }}></Box>
                  ))}
                </Box>
              )}
            </Box>
            <Box className="product_price">
              {!priced ? (
                <>
                  <span className="price">가격 미정</span>
                  <span className="fee">가격이 정해지면 구매할 수 있어요</span>
                </>
              ) : item.soldOut ? (
                <>
                  <span className="price">{won(product.price)}</span>
                  <span className="fee"><SoldOutLabel /> 지금은 구매할 수 없어요</span>
                </>
              ) : (
                <>
                  <span className="price">{won(product.price)}</span>
                  <span className="fee">배송비 및 관부가세 포함</span>
                </>
              )}
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box className="product_delivery">
              <Box>
                <Box component="p" className="delivery_title">
                  배송정보
                </Box>
                <Box component="p" className="delivery_info">
                  <Box component="span" sx={{ color: palette.gray800 }}>
                    빠른배송
                  </Box>
                  <Box component="span" sx={{ ml: 1, color: palette.error }}>
                    불가능
                  </Box>
                </Box>
              </Box>
              <Box className="button">
                <OrderButton fullWidth>주문제작</OrderButton>
              </Box>
            </Box>
          </ProductMainInfo>
          <BrandButton brandData={brandData}/>
        </Box>
        
        
        <ProductViewTabs>
          <Tabs
            value={tabValue}
            variant="fullWidth" 
            onChange={handleViewTab} 
            aria-label="main category"
          >
            <Tab label="상품설명" {...viewProps(0)} />
            <Tab label="리뷰" {...viewProps(1)} />
            <Tab label="문의사항" {...viewProps(2)} />
          </Tabs>
        </ProductViewTabs>

        <ViewTabPanel value={tabValue} index={0}>
          <DetailViewPanel />
        </ViewTabPanel>

        <ViewTabPanel value={tabValue} index={1}>
          <ReviewPanel />
        </ViewTabPanel>

        <ViewTabPanel value={tabValue} index={2}>
          <PersonalQnaPanel />
        </ViewTabPanel>
      </Box>

      <OrderSelector 
        container={() => contentRef.current}
        drawerOpen={optionOpen} 
        toggleDrawer={toggleDrawer} 
        selection={selection}
        onSelectionChange={setSelection}
      />

      <NaviWrap className="pair" sx={{ zIndex: 2 }}>
        <SecondaryButton onClick={goToCart} disabled={!purchasable}>장바구니</SecondaryButton>
        <PrimaryButton onClick={goToOrder} disabled={!purchasable}>{item.soldOut ? "품절" : "구매하기"}</PrimaryButton>
      </NaviWrap>
      
      <BasicModal open={modalOpen} onClose={handleClose}>
        <Box>
          {modalType === "error" && (
            <>
              <div className="content">필수 옵션을 선택해주세요.</div>
              <ButtonGroup fullWidth>
                <PrimaryButton onClick={handleClose}>확인</PrimaryButton>
              </ButtonGroup>
            </>
          )}
          {modalType === "cart" && (
            <>
              <div className="content">선택된 상품을 장바구니에 담으시겠습까?</div>
              <ButtonGroup fullWidth>
                <SecondaryButton onClick={handleClose}>취소</SecondaryButton>
                <PrimaryButton onClick={handleAddCart}>확인</PrimaryButton>
              </ButtonGroup>
            </>
          )}
          {modalType === "added" && (
            <>
              <div className="content">장바구니에 담았습니다.</div>
              <ButtonGroup fullWidth>
                <SecondaryButton onClick={handleClose}>계속 쇼핑하기</SecondaryButton>
                <PrimaryButton onClick={() => navigate("/cart")}>장바구니 보기</PrimaryButton>
              </ButtonGroup>
            </>
          )}
        </Box>
      </BasicModal>
    </>
  )
}
/**
 * 상품 상세 경로: /shop/product/:productId
 * 카탈로그에 없는 ID면 404. 상품이 바뀌면 key로 다시 마운트해 옵션·모달 상태를 새로 시작한다.
 */
const ProductView = () => {
  const { productId } = useParams()
  const item = getProduct(productId)
  if (!item) return <NotFound />
  return <ProductDetail key={item.id} item={item} />
}

export default ProductView