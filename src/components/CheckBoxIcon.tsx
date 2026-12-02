
import { Checkbox, CheckboxProps } from "@mui/material"
import { Check } from "@mui/icons-material"
import { palette } from "../styles/tokens"

function CheckboxIcon(props: CheckboxProps) {
  return (
    <Checkbox
      disableRipple
      checkedIcon={<Check sx={{ color: palette.black }} />}
      icon={<Check sx={{ color: palette.gray500 }} />}
      inputProps={{ "id": props.id }}
      checked={props.checked}
      onChange={props.onChange}
    />
  )
}

export default CheckboxIcon