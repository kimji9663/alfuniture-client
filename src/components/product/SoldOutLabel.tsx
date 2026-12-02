import { Box } from "@mui/material"
import { palette, font } from "../../styles/tokens"

/** "품절" 표시 (상품 카드·장바구니 공통). 흰 글자 / #333 배경 = 12.6:1 */
const SoldOutLabel = () => (
  <Box
    component="span"
    data-testid="sold-out"
    sx={{
      display: "inline-block",
      px: "6px",
      fontSize: font.size.labelSmall,
      lineHeight: "18px",
      fontWeight: font.weight.bold,
      color: palette.white,
      backgroundColor: palette.gray900,
      whiteSpace: "nowrap",
    }}
  >
    품절
  </Box>
)

export default SoldOutLabel
