import React, { FC } from 'react'
import { Typography, Box } from '@mui/material'
import { IconCart, IconNotification } from '../../assets/images'
import BackButton from './BackButton'
import { Link, useNavigate } from 'react-router-dom'
import { font } from "../../styles/tokens"

interface TitleProps {
  title: string[]; // props의 타입 정의
}

const CenterTitle : FC<TitleProps> = ({title}) => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };
  return (
    
    <Box sx={{display: 'flex', alignItems: 'center', height: '41px', p:"8px 0"  }}>
      <Box sx={{ width:"20%"}}>
        <Box sx={{ pl: 2}} >
          <BackButton onClick={goBack} />
        </Box>
      </Box>
      <Typography
        variant="h6"
        sx={{
          fontWeight: font.weight.bold,
          width:"60%",
          textAlign: "center"
        }}
      >
        {title[0]}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center',justifyContent: 'flex-end', right: 0,width:"20%"}}>
        <Box sx={{ mr: 1 }}>
          <Link to="/cart" aria-label="장바구니" style={{ display: 'flex',alignItems: 'center', textDecoration: 'none' }}>
            <IconCart />
          </Link>
        </Box>
        <Box sx={{ mr: 2 }}>
          <Link to="/notification" aria-label="알림" style={{ display: 'flex',alignItems: 'center', textDecoration: 'none' }}>
            <IconNotification />
          </Link>
        </Box>
      </Box>
    </Box>
    
  )
}

export default CenterTitle
