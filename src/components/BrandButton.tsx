import { Box, Typography, Button } from "@mui/material"
import { ArrowRight, IconHeartSmall } from "../assets/images"

interface BrandButtonProps {
  brandData: {
    name: string;
    description: string;
    image: string;
    isLiked: boolean;
  };
}

const BrandButton: React.FC<BrandButtonProps> = ({ brandData }) => {
  
  return (
    <Button sx={{ display: "felx", alignItems: "center", py: 1, px: 0, border: "1px solid #DADADA", borderRadius: 0, textAlign: "left", width: "100%" }}>
      <Box sx={{ px: 2, width: "72px", height: "66px" }}>
        {brandData.image ? (
          <img src={brandData.image} alt={brandData.name} style={{ width: "100%", height: "100%" }} />
        ) : (
          // 로고가 없는 브랜드: 첫 글자로 대신 표시
          <Box aria-hidden="true" sx={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "#F1F1F1", color: "#333", fontWeight: "bold", fontSize: "1.25rem" }}>
            {brandData.name.charAt(0).toUpperCase()}
          </Box>
        )}
      </Box>
      <Box>
        <Typography sx={{ color: "#333", fontSize: ".875rem", fontWeight: "bold", "& > svg": { ml: 1 / 2 } }}>
          {brandData.name}
          <ArrowRight />
        </Typography>
        <Typography sx={{ color: "#707070", fontSize: ".75rem" }}>{brandData.description}</Typography>
      </Box>
      <Box sx={{ ml: "auto", px: 4, "& > svg": { display: "block" } }}>
        <IconHeartSmall />
      </Box>
    </Button>
  )
}
export default BrandButton