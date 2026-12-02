import React, { useState } from "react"
import { Box, Divider, FormControl } from "@mui/material"
import CheckboxIcon from "../../components/CheckBoxIcon"
import { orderTermsAgreementData } from "../../data"
import { palette, font } from "../../styles/tokens"
import { AgreeCheckbox } from "../../styles/checkbox.styles"

interface OrderTermsProps {
  termsAgree: boolean
  changeOrderData: (val:boolean) => void
}

const OrderTermsAgreement = ({termsAgree, changeOrderData}:OrderTermsProps) => {
  const required = orderTermsAgreementData.filter((el) => el.require === true).map(el => el.id)
  const [checkedAgreeList, setCheckedAgreeList] = useState<string[]>([])
  const [checkedAgreeAll, setCheckedAgreeAll] = useState(false)

  const handleCheckAgreeAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if(event.currentTarget.checked){
      setCheckedAgreeList([...checkedAgreeList, ...orderTermsAgreementData.map(el => el.id)])
      if (event.currentTarget.id === "check_agree_all"){
        setCheckedAgreeAll(true)
        termsAgree = true
      }
    } else {
      setCheckedAgreeList([])
      setCheckedAgreeAll(false)
      termsAgree = false
    }
    changeOrderData(termsAgree)
  }

  const handleCheckEach = (event: React.ChangeEvent<HTMLInputElement>, id:string) => {
    const checkListLength = checkedAgreeList.filter(el => required.includes(el)).length
    if (event.currentTarget.checked){
      setCheckedAgreeList([...checkedAgreeList, id])
      console.log(checkListLength, required.length)
      if (checkedAgreeList.length === orderTermsAgreementData.length - 1){
        setCheckedAgreeAll(true)
        termsAgree = true
      }
    } else {
      setCheckedAgreeList(checkedAgreeList.filter((el) => el !== id))
      setCheckedAgreeAll(false)
      termsAgree = false
    }
    changeOrderData(termsAgree)
  }
  
  const children = (
    <Box sx={{ py: 2, background: palette.gray50 }}>
      {orderTermsAgreementData.map((el, index) => (
        <AgreeCheckbox
          sx={index === 0 ? { mt: 2 } : null}
          key={el.id}
          control={
            <CheckboxIcon 
              id={el.id} 
              onChange={e => handleCheckEach(e, el.id)}
              checked={checkedAgreeList.includes(el.id)}
            />
          } 
          labelPlacement="end" 
          label={<><span className="sub">{el.require ? "[필수]" : "[선택]"}</span> {el.label}</>}
        />
      ))}
    </Box>
  )

  return (
    <>
      <Box sx={{ p: 2 }}>
        <FormControl 
          fullWidth 
          component="fieldset"
          sx={{
            "& label": {
              margin: 0,
            },
            "& label span": {
              fontSize: font.size.labelMedium
            },
            "& > label > span": {
              fontSize: font.size.titleSmall
            }
          }}
        >
          <AgreeCheckbox 
            sx={{ mb: 2 }}
            control={
              <CheckboxIcon 
                id="check_agree_all"
                onChange={handleCheckAgreeAll}
                checked={checkedAgreeAll}
              />
            }
            labelPlacement="end" 
            label="주문 내용 모두 동의"
          />
          <Divider sx={{ borderColor: palette.gray900 }} />
          {children}
        </FormControl>
      </Box>
    </>
  )
}

export default OrderTermsAgreement