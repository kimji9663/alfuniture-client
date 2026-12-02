import React, { FC } from "react"
import { Typography, Box } from "@mui/material"
import { ArrowWhite } from "../../assets/images"
import { Link, useNavigate  } from "react-router-dom"
import { palette } from "../../styles/tokens"

interface TitleProps {
  title: string[]; // props의 타입 정의
}

const WhiteTitle: FC<TitleProps> = ({title}) => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        maxWidth: "420px",
        height: "50px",
        color: palette.gray300,
        border: "1px solid white",
        backgroundColor: palette.alpha.white0,
        position :"fixed", top:0, zIndex: "999"
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", m: 2, textAlign: "center" }}>
        <Box component={Link} to="/" aria-label="뒤로 가기" sx={{ display: "flex", textDecoration: "none" }}>
          <ArrowWhite onClick={goBack}/>
        </Box>
      </Box>
      <Typography
        sx={{ height: "100%", pl: 2, display: "flex", alignItems: "center", borderLeft: `1px solid ${palette.gray300}` }}
      >
        {title[0]}
      </Typography>
    </Box>
  )
}

export default WhiteTitle
