import { Box, Typography, Button, IconButton } from "@mui/material"
import { useNavigate } from "react-router-dom"
import { ArrowRight, IconHeartSmall, IconLikeOn } from "../assets/images"
import { useBrandLikes } from "../store/brandLikes"
import { palette, font } from "../styles/tokens"

interface BrandButtonProps {
  brandData: {
    name: string;
    description: string;
    image: string;
  };
}

/**
 * 상품 상세의 브랜드 줄: 브랜드 영역(누르면 브랜드 화면) + 브랜드 찜 하트
 * 예전에는 하트가 버튼 안에 있어서 따로 누를 수 없었다 (버튼 안의 버튼). 지금은 형제 요소로 나눴다.
 * 크기는 예전과 같다: 하트 칸 = 좌우 24px + 버튼 여백 8px + 아이콘 10px (예전 px: 4 = 32px)
 */
const BrandButton: React.FC<BrandButtonProps> = ({ brandData }) => {
  const navigate = useNavigate()
  const { isBrandLiked, toggleBrandLike } = useBrandLikes()
  const liked = isBrandLiked(brandData.name)

  return (
    <Box sx={{ display: "flex", alignItems: "center", border: `1px solid ${palette.gray300}`, width: "100%", boxSizing: "border-box" }}>
      <Button
        onClick={() => navigate("/style/brand")}
        sx={{ flex: 1, justifyContent: "flex-start", alignItems: "center", py: 1, px: 0, borderRadius: 0, textAlign: "left", minWidth: 0 }}
      >
        <Box sx={{ px: 2, width: "72px", height: "66px" }}>
          {brandData.image ? (
            <Box component="img" src={brandData.image} alt={brandData.name} sx={{ width: "100%", height: "100%" }} />
          ) : (
            // 로고가 없는 브랜드: 첫 글자로 대신 표시
            <Box aria-hidden="true" sx={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", bgcolor: palette.nearGray.xF1F1F1, color: palette.gray900, fontWeight: font.weight.bold, fontSize: font.size.titleLargeSmall }}>
              {brandData.name.charAt(0).toUpperCase()}
            </Box>
          )}
        </Box>
        <Box>
          <Typography sx={{ color: palette.gray900, fontSize: font.size.titleSmall, fontWeight: font.weight.bold, "& > svg": { ml: 1 / 2 } }}>
            {brandData.name}
            <ArrowRight />
          </Typography>
          <Typography sx={{ color: palette.gray700, fontSize: font.size.labelMedium }}>{brandData.description}</Typography>
        </Box>
      </Button>
      <IconButton
        aria-label={`${brandData.name} 브랜드 찜`}
        aria-pressed={liked}
        onClick={() => toggleBrandLike(brandData.name)}
        sx={{ mx: "24px", p: "8px", "& > svg": { display: "block" } }}
      >
        {liked ? <IconLikeOn width={10} height={10} aria-hidden="true" /> : <IconHeartSmall aria-hidden="true" />}
      </IconButton>
    </Box>
  )
}
export default BrandButton
