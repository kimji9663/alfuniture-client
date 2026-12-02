import React, { FC } from 'react'
import { Typography, Box } from '@mui/material'
import { IconCart, IconNotification, IconSearch } from '../../assets/images'
import BackButton from './BackButton'
import { Link, useNavigate } from 'react-router-dom'
import { font } from "../../styles/tokens"

interface TitleProps {
  title: string[]; // props의 타입 정의
  /** 장바구니 왼쪽에 검색 아이콘 (상품 목록) */
  showSearch?: boolean;
}

const LeftTitle: FC<TitleProps> = ({title, showSearch = false}) => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', height: '41px', p:"8px 0" }}>
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', ml: 2 }}>
        <BackButton onClick={goBack} />
        <Typography variant="h6" sx={{ ml: 1, display: 'flex', alignItems: 'center',fontWeight: font.weight.bold }}>{title[0]}</Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'flex-end' }}>
        {showSearch && (
          <Box sx={{ mr: 1 }}>
            <Box component={Link} to="/search" aria-label="상품 검색" sx={{ display: 'flex', textDecoration: 'none' }}>
              <IconSearch aria-hidden="true" />
            </Box>
          </Box>
        )}
        <Box sx={{ mr: 1 }}>
          <Box component={Link} to="/cart" aria-label="장바구니" sx={{ display: 'flex', textDecoration: 'none' }}>
            <IconCart />
          </Box>
        </Box>
        <Box sx={{ mr: 2 }}>
          <Box component={Link} to="/notification" aria-label="알림" sx={{ display: 'flex', textDecoration: 'none' }}>
            <IconNotification />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default LeftTitle
