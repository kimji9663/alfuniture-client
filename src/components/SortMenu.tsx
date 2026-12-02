import React, { useState } from "react"
import { Button, Menu, MenuItem } from "@mui/material"
import { IconShift } from "../assets/images"
import { palette, font } from "../styles/tokens"

interface SortMenuProps<K extends string> {
  value: K
  /** 메뉴에 보여 줄 정렬 (순서대로) */
  options: { key: K; label: string }[]
  onChange: (key: K) => void
  /**
   * 버튼 여백을 없앤다 (기본). 찜 목록은 예전 버튼과 같은 자리에 두려고 MUI 기본 여백을 그대로 쓴다(false)
   */
  compact?: boolean
}

/**
 * 정렬 버튼 + 메뉴 (상품 목록·검색 결과·찜 목록)
 * 버튼 모양은 찜 목록의 "최근 찜한 순 ⇅" 버튼과 같다.
 */
const SortMenu = <K extends string>({ value, options, onChange, compact = true }: SortMenuProps<K>) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const open = Boolean(anchor)
  const label = options.find((o) => o.key === value)?.label ?? options[0]?.label ?? ""

  const choose = (key: K) => {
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
        aria-label={`정렬: ${label}`}
        onClick={(e: React.MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)}
        sx={{
          color: palette.gray900,
          fontSize: font.size.titleSmall,
          ...(compact ? { p: 0, minWidth: 0 } : {}),
          "& > svg": { ml: 1 / 2, verticalAlign: "middle" },
        }}
      >
        {label}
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
        {options.map((o) => (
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
