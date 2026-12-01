import React, { useState } from "react";
import { IconXblack } from "../../assets/images";
import { iconButtonReset } from "../../components/title/BackButton";
import QuantityInput from "../../components/QuantityInput";
import { Box, IconButton } from "@mui/material";
import CenterTitle from "../../components/title/CenterTitle"
import NoData from "../../components/NoData"
import { CustomCheckbox } from "../../styles/checkbox.styles"
import { NaviWrap } from "../../components/navigationbar.styles"
import { PrimaryButton } from "../../styles/buttons.styles"
import { useNavigate } from "react-router-dom"
import { useCart, productImage } from "../../store/cart"
import { isSoldOut } from "../../data/products"
import SoldOutLabel from "../../components/product/SoldOutLabel"
import type { OrderState } from "../order/Order"
import { LabelMediumGray7Typography, LabelMediumGray9ypography, TitleMediumBoldGray9Typography } from "../../components/Typography"
import { palette, font } from "../../styles/tokens"

function CartPage() {
  // 장바구니 내용은 전역 스토어(src/store/cart.tsx)에서 가져온다
  const { items: data, removeItem, setCount } = useCart();

  // 선택 상태는 이 화면에서만 쓰므로 로컬 상태. 배열 위치가 아니라 장바구니 줄 ID로 관리한다.
  // "선택 해제한 ID"를 저장해서, 새로 담긴 상품은 자동으로 선택된 상태가 된다.
  const [deselected, setDeselected] = useState<Set<string>>(() => new Set());
  // 품절 상품은 장바구니에 남겨 두되 선택할 수 없다 (금액·주문에서 빠짐). 삭제는 사용자가 직접 한다
  const isSelected = (product: { id: string; productId: string }) =>
    !deselected.has(product.id) && !isSoldOut(product.productId);
  const selectedItems = data.filter(isSelected);

  // 선택된 상품을 토글하는 함수
  const toggleProduct = (id: string) => {
    setDeselected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  // 선택된 상품들의 가격 합계 (단가 × 수량)
  const productPrice = selectedItems.reduce((total, product) => total + product.price * product.count, 0);
  const deliveryCharge = selectedItems.reduce((total, product) => total + product.deliveryCharge, 0);
  const totalPrice = productPrice + deliveryCharge;
  // "N개 선택상품": 선택된 상품 종류(장바구니 줄) 수. 수량 합계가 아님 (예: 2개+1개 담은 2종 → "2개")
  const totalCount = selectedItems.length;

  // + / - 버튼: 수량 1~99 범위는 스토어에서 보장
  const increaseQuantity = (id: string, count: number) => setCount(id, count + 1);
  const decreaseQuantity = (id: string, count: number) => {
    if (count > 1) setCount(id, count - 1);
  };

  const handleActiveOrder = selectedItems.length === 0;
  const navigate = useNavigate()
  const handleGoToOrder = () => {
    // 선택한 장바구니 줄만 주문서로 넘긴다
    const state: OrderState = { source: "cart", ids: selectedItems.map((item) => item.id) }
    navigate("/order", { state })
  }

  const deleteItem = (id: string) => {
    removeItem(id);
    setDeselected((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }
  return (
    <>
      <CenterTitle title={["장바구니"]} />
      {data.length > 0 ? (
        // 데이터가 있을 때 렌더링
        <Box sx={{minHeight:"calc(100vh - 57px)", position:"relative", display:"flex", flexDirection:"column", justifyContent:"space-between"}}>
          <Box>
            {data.map((product) => (
              <Box
                key={product.id}
                sx={{
                  p: "24px 16px",
                  display: "flex",
                  background: palette.gray100,
                  mb: "26px",
                  alignItems: "flex-start",
                  pb: 1,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    width: "16px",
                    mr: 2
                  }}>
                <CustomCheckbox
                  type="checkbox"
                  aria-label={`${product.productName} 선택`}
                  checked={isSelected(product)}
                  disabled={isSoldOut(product.productId)}
                  onChange={() => toggleProduct(product.id)}
                />
                </Box>
                <Box sx={{flexGrow: "1"}}>
                  <Box 
                    sx={{
                    display: "flex"
                  }}>
                    <Box 
                      sx={{
                      width: "100px",
                      height: "100px",
                      mr: 2
                    }}>
                      <img
                        src={productImage(product.productId)}
                        alt={product.productName}
                        style={{ width: "100px", height: "100px", objectFit: "cover", opacity: isSoldOut(product.productId) ? 0.5 : 1 }}
                      />
                    </Box>
                    <Box 
                      sx={{flexGrow: "1", position:"relative", height: "100px"}}>
                      <Box sx={{height: "20px", display:"flex", width:"100%", justifyContent:"space-between"}}>
                        <Box >
                          <LabelMediumGray9ypography sx={{fontWeight:font.weight.semibold}}>{product.shopName}</LabelMediumGray9ypography>
                        </Box>
                        {/* 삭제: 키보드(Tab/Enter)로도 누를 수 있는 실제 버튼 */}
                        <button
                          type="button"
                          aria-label={`${product.productName} 삭제`}
                          onClick={() => deleteItem(product.id)}
                          style={iconButtonReset}
                        >
                          <IconXblack aria-hidden="true" />
                        </button>
                      </Box>
                      <TitleMediumBoldGray9Typography>
                        {product.productName}
                        {isSoldOut(product.productId) && <> <SoldOutLabel /></>}
                      </TitleMediumBoldGray9Typography>
                      <Box sx={{fontSize: font.size.labelMedium, height: "20px", lineHeight: "20px", letterSpacing: "-0.25px", color: palette.gray700}}>
                        <span style={{marginRight: "8px"}}>{product.option1}</span>
                        <span style={{fontSize: font.size.titleSmall, marginRight: "8px"}}>|</span>
                        {product.option2 && 
                        <span>
                          <span style={{marginRight: "8px"}}>{product.option2}</span>
                          <span style={{fontSize: font.size.titleSmall, marginRight: "8px"}}>|</span>
                        </span>}
                        <span><span>{product.count}</span>개</span>
                      </Box>
                      <Box sx={{position:"absolute", bottom: "0", display: "flex", justifyContent: "space-between", width: "100%"}}>
                        <Box sx={{display: "flex", height: "20px"}}>
                          <IconButton 
                            sx={{fontSize: font.size.titleMedium,
                              color: palette.gray800,
                              background: palette.gray200,
                              width: "20px",
                              height: "20px",
                              fontWeight: font.weight.light}}
                            aria-label={`${product.productName} 수량 줄이기`}
                            disabled={isSoldOut(product.productId)}
                            onClick={() => decreaseQuantity(product.id, product.count)}>
                                <span
                                  style={{
                                    position: "absolute",
                                    top: "45%",
                                    left: "50%",
                                    transform: "translate(-50%, -50%)",
                                  }}
                                >
                                  -
                                </span>
                            </IconButton>
                            {/* 수량 직접 입력: 포커스가 빠지거나 Enter로 확정, 1~99 */}
                            <QuantityInput
                              value={product.count}
                              onCommit={(count) => setCount(product.id, count)}
                              label={`${product.productName} 수량`}
                              disabled={isSoldOut(product.productId)}
                              style={{
                                padding: "0",
                                fontSize: font.size.labelMedium,
                                height: "20px",
                                width: "26px",
                                textAlign: "center", 
                                verticalAlign: "middle",
                                margin: "0 7px",
                                border: `0.5px solid ${palette.gray250}`,
                                backgroundColor:palette.gray100
                              }}
                            />
                          <IconButton 
                            sx={{fontSize: font.size.titleMedium,
                              color: palette.gray800,
                              background: palette.gray200,
                              width: "20px",
                              height: "20px",
                              fontWeight: font.weight.light}}
                            aria-label={`${product.productName} 수량 늘리기`}
                            disabled={isSoldOut(product.productId)}
                            onClick={() => increaseQuantity(product.id, product.count)}>
                                <span
                                  style={{
                                    position: "absolute",
                                    top: "45%",
                                    left: "50%",
                                    transform: "translate(-50%, -50%)",
                                  }}
                                >
                                  +
                                </span>
                            </IconButton>
                        </Box>
                        <Box sx={{fontSize: font.size.labelMedium,
                              height: "16px",
                              letterSpacing: "-0.25px",
                              fontWeight: font.weight.bold
                            }}>
                            <span>{product.price.toLocaleString()}</span>원
                          </Box>
                      </Box>
                    </Box>
                  </Box>
                  <Box sx={{fontSize: font.size.labelMedium,
                              letterSpacing: "-0.25px",
                              pt: 1,
                              mt: 3,
                              borderTop: `1px solid ${palette.gray300}`                            
                            }}>
                    <Box 
                      sx={{display: "flex",
                        height: "20px",
                        justifyContent: "space-between",
                        mb: "4px"
                      }}>
                      <Box sx={{color: palette.gray700}}>배송비</Box>
                      <Box>
                      {product.deliveryCharge === 0 ? (
                        <span>무료배송</span>
                        ) : (
                          <>
                            <span>{product.deliveryCharge.toLocaleString()}</span>
                            <span>원</span>
                          </>
                        )}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
            ))}
            <Box sx={{pt:2, px:2, pb:5}}>
              <Box sx={{borderTop:`1px solid ${palette.gray300}`, py:3}}>
                <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:2}}>
                  <LabelMediumGray7Typography sx={{lineHeight: "16px",}}>총 상품금액</LabelMediumGray7Typography>
                  <LabelMediumGray9ypography>{productPrice.toLocaleString()+"원"}</LabelMediumGray9ypography>
                </Box>
                <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:2}}>
                  <LabelMediumGray7Typography sx={{lineHeight: "16px",}}>배송비</LabelMediumGray7Typography>
                  <LabelMediumGray9ypography>{deliveryCharge.toLocaleString()+"원"}</LabelMediumGray9ypography>
                </Box>
              </Box>
              <Box sx={{borderTop:`1px solid ${palette.gray900}`, py:2}}>
                <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                  <TitleMediumBoldGray9Typography>결제금액</TitleMediumBoldGray9Typography>
                  <TitleMediumBoldGray9Typography data-testid="cart-total">{totalPrice.toLocaleString()+"원"}</TitleMediumBoldGray9Typography>
                </Box>
              </Box>
            </Box>
          </Box>
          <Box sx={{position:"sticky", bottom:0, width:"100%"}}>
            <NaviWrap className="single">
              <PrimaryButton 
                disabled={handleActiveOrder}
                onClick={handleGoToOrder}
              >
                {totalCount+"개 선택상품 구매하기"}
              </PrimaryButton>
            </NaviWrap>
          </Box>
          
        </Box>
        //
      ) : (
        // 데이터가 없을 때 렌더링
        <NoData  message={"장바구니에 담은 상품이 없습니다."} linkText={"상품 보러가기"} linkTo={"/shop"}/>
      )}
      
    </>
  );
}


export default CartPage;
