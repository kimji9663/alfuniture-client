import React, { FC } from 'react'
import { Typography, Box } from '@mui/material'
import BackButton from './BackButton'
import { useNavigate } from 'react-router-dom'
import { font } from "../../styles/tokens"

interface TitleProps {
  title: string[]; // props의 타입 정의
}

const LeftTitleNoIcon: FC<TitleProps> = ({title}) => {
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
    </Box>
  )
}

export default LeftTitleNoIcon
