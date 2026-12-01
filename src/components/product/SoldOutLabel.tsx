import { Box } from "@mui/material"

/** "품절" 표시 (상품 카드·장바구니 공통). 흰 글자 / #333 배경 = 12.6:1 */
const SoldOutLabel = () => (
  <Box
    component="span"
    data-testid="sold-out"
    sx={{
      display: "inline-block",
      px: "6px",
      fontSize: "11px",
      lineHeight: "18px",
      fontWeight: 700,
      color: "#FFFFFF",
      backgroundColor: "#333333",
      whiteSpace: "nowrap",
    }}
  >
    품절
  </Box>
)

export default SoldOutLabel
