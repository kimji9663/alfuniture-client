import React from "react";
import { Box, Typography } from "@mui/material"
import { palette, font } from "../../styles/tokens"

// 데이터의 타입 정의
interface NotificationData {
  title: string;
  name: string;
  content: string;
  date: string;
}

// ListItem 컴포넌트
const ListItem: React.FC<{ item: NotificationData; isLastItem: boolean }> = ({ item, isLastItem }) => {
  return (
    <Box
      sx={{
        p: "24px 16px",
        borderTop: `1px solid ${palette.gray600}`,
        borderBottom: isLastItem ? `1px solid ${palette.gray600}` : "none", // 마지막 요소에만 borderBottom 적용
      }}
    >
      <Box sx={{ backgroundColor: palette.black, color: palette.white, display: "inline-flex", p: "5px 8px", fontSize: font.size.labelMedium, mb: 2 }}>{item.title}</Box>
      <Box sx={{ fontSize: font.size.labelMedium, mb: "4px", letterSpacing: "-0.25px" }}>
        {item.name.trim() !== "" ? (
          <>
          <Box component="span" sx={{ color: palette.black, fontSize: font.size.labelMedium, marginBottom: "4px", letterSpacing: "-0.25px" }}>{item.name + " "}</Box>
          <Box component="span" sx={{ color: palette.gray700, fontSize: font.size.labelMedium, marginBottom: "4px", letterSpacing: "-0.25px" }}>{item.content}</Box>
          </>
        ) : (
          <Box component="span" sx={{ color: palette.black, fontSize: font.size.labelMedium, marginBottom: "4px", letterSpacing: "-0.25px" }}>{item.content}</Box>
        )}
      </Box>
      <Typography sx={{ fontSize: font.size.labelMedium, color: palette.gray700 }}>{item.date}</Typography>
    </Box>
  );
};

export default ListItem;
