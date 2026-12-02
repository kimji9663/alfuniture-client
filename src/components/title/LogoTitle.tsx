import React from 'react'
import { Box } from '@mui/material'
import { Logo, IconNotification } from '../../assets/images'
import { Link } from 'react-router-dom'

const LogoTitle = () => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', height: '41px', p:"8px 0" }}>
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', ml: 2 }}>
        <Box component={Link} to="/home" aria-label="홈" sx={{ display: 'flex', textDecoration: 'none' }}>
          <Logo />
        </Box>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'flex-end' }}>
        <Box sx={{ mr: 2 }}>
          <Box component={Link} to="/notification" aria-label="알림" sx={{ display: 'flex', textDecoration: 'none' }}>
            <IconNotification />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default LogoTitle
