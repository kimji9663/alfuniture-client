import React, { useState } from "react"
import { Button, Menu, MenuItem } from "@mui/material"
import { IconShift } from "../assets/images"
import { palette, font } from "../styles/tokens"
import { SORT_OPTIONS, SortKey, sortLabel } from "../pages/shop/sortProducts"

interface SortMenuProps {
  value: SortKey
  onChange: (key: SortKey) => void
}

/**
 * 정렬 버튼 + 메뉴 (상품 목록·검색 결과)
 * 버튼 모양은 찜 목록의 "최근 찜한 순 ⇅" 버튼과 같다.
 */
const SortMenu = ({ value, onChange }: SortMenuProps) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const open = Boolean(anchor)

  const choose = (key: SortKey) => {
    setAnchor(null)
    if (key !== value) onChange(key)
  }

  return (
    <>
      <Button
        id="sort-button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? "sort-menu" : undefined}
        aria-label={`정렬: ${sortLabel(value)}`}
        onClick={(e: React.MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)}
        sx={{
          color: palette.gray900,
          fontSize: font.size.titleSmall,
          p: 0,
          minWidth: 0,
          "& > svg": { ml: 1 / 2, verticalAlign: "middle" },
        }}
      >
        {sortLabel(value)}
        <IconShift aria-hidden="true" />
      </Button>
      <Menu
        id="sort-menu"
        anchorEl={anchor}
        open={open}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        MenuListProps={{ "aria-labelledby": "sort-button" }}
      >
        {SORT_OPTIONS.map((o) => (
          <MenuItem
            key={o.key}
            selected={o.key === value}
            aria-checked={o.key === value}
            role="menuitemradio"
            onClick={() => choose(o.key)}
            sx={{ fontSize: font.size.titleSmall, color: palette.gray900, minHeight: "40px" }}
          >
            {o.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}

export default SortMenu
