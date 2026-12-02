import React, { FC } from 'react'
import { Typography, Box } from '@mui/material'
import { IconCart, IconNotification } from '../../assets/images'
import BackButton from './BackButton'
import { Link, useNavigate } from 'react-router-dom'
import { font } from "../../styles/tokens"

interface TitleProps {
  title: string[]; // props의 타입 정의
}

const LeftTitle: FC<TitleProps> = ({title}) => {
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
        <Box sx={{ mr: 1 }}>
          <Link to="/cart" aria-label="장바구니" style={{ display: 'flex', textDecoration: 'none' }}>
            <IconCart />
          </Link>
        </Box>
        <Box sx={{ mr: 2 }}>
          <Link to="/notification" aria-label="알림" style={{ display: 'flex', textDecoration: 'none' }}>
            <IconNotification />
          </Link>
        </Box>
      </Box>
    </Box>
  )
}

export default LeftTitle
