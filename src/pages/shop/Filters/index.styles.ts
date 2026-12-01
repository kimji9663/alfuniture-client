import { Box, Button, MenuItem, MenuList } from '@mui/material';
import { styled } from '@mui/material/styles';
import { FlexAlignItemsCenterBox, FlexBox } from '../../../components/Box';
import { palette, font } from "../../../styles/tokens"

export const OptionTagContainer = styled(FlexBox)(() => ({
  columnGap: '0.5rem',
  marginTop: '0.5rem',
}))

export const OptionTag = styled(FlexAlignItemsCenterBox)(() => ({
  backgroundColor: palette.ink,
  color: palette.white,
  padding: '0.5rem 0.38rem',
  columnGap: '0.25rem',
  '& .MuiIconButton-root': {
    padding: 0,
    width: '1rem',
    height: '1rem',
    color: palette.gray300
  }
}))

export const FilterMenuContainer = styled(Box)(() => ({
  padding: '0rem 1rem',
  height: '70vh',
  paddingBottom: '82px',
  overflow: 'hidden',
  backgroundColor: palette.white
}))

export const FilterMenuHeader = styled(Box)(() => ({
  padding: '1.5rem 0',
  position: 'sticky',
  top: 0,
  zIndex: 999,
  backgroundColor: palette.white
}))

export const FilterMenuBody = styled(MenuList)(() => ({
  // maxHeight: 'calc(70vh - 5rem)',
  overflow: 'auto'
}))

export const FilterMenuItem = styled(MenuItem)(() => ({
  display: 'flex',
  columnGap: '1rem',
  padding: '1rem',
  borderBottom: `1px solid ${palette.gray300}`,
  '&.priceType': {
    paddingTop: '2.12rem',
    paddingBottom: '1.12rem',
    justifyContent: 'right'
  },
  '&.Mui-selected': {
    backgroundColor: palette.ink,
    '& .MuiTypography-root': {
      color: palette.gray100
    }
  },
  '&.Mui-selected:hover': {
    backgroundColor: palette.ink,
    '& .MuiTypography-root': {
      color: palette.gray100
    }
  },
  '& .MuiInput-input': {
    textAlign: 'end'
  }
}))

export const ShowProductButton = styled(Button)(() => ({
  borderRadius: 0,
  width: '100%',
  height: '74px',
  padding: '1.12rem',
  position: 'fixed',
  bottom: 0,
  color: palette.white,
  backgroundColor: palette.black,
  '&:hover': {
    backgroundColor: palette.black
  },
  fontSize: font.size.titleMedium,
  fontWeight: font.weight.medium,
  lineHeight: '1.5rem'
}))