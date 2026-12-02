import { styled } from "@mui/material/styles"
import { Box, FormControl, List } from "@mui/material"
import { palette, font } from "../../styles/tokens"

export const AvatarList = styled(List)(() => ({
  padding: 0,
  '& > .MuiButtonBase-root.Mui-selected': {
    backgroundColor: 'transparent',
  },
  '& .MuiTypography-root': {
    color: palette.gray800,
    fontSize: font.size.titleSmall,
  },
}))

export const OutlinedTag = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  flex: '1 1 auto',
  boxSizing: 'border-box',
  padding: '12.7px 8px 12.7px 16px',
  maxWidth: '48%',
  borderRadius: 0,
  border: `1px solid ${palette.gray300}`,
  color: palette.gray700,
  '& > img': {
    width: '18px',
    marginRight: '4px',
  }
}))

export const OutlinedCheckbox = styled(FormControl)(() => ({
  '& input': {
    display: 'none',
  },
  '& label': {
    display: 'flex',
    alignItems: 'center',
    padding: '6.5px 12px',
    borderRadius: '18px',
    border: `1px solid ${palette.gray300}`,
    fontSize: font.size.titleSmall,
  },
  '& input:checked + label': {
    border: `1px solid ${palette.ink}`,
    backgroundColor: palette.ink,
    color: palette.white,
  },
  '& label > img': {
    width: '18px',
    marginRight: '4px',
  },
}))
