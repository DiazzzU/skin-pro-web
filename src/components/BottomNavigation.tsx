import { useNavigate, useLocation } from 'react-router-dom'
import {
  BottomNavigation as MuiBottomNavigation,
  BottomNavigationAction,
} from '@mui/material'
import PersonIcon from '@mui/icons-material/Person'
import InventoryIcon from '@mui/icons-material/Inventory'
import ShowChartIcon from '@mui/icons-material/ShowChart'

export function BottomNavigation() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <MuiBottomNavigation
      value={location.pathname}
      onChange={(_, newValue) => {
        navigate(newValue)
      }}
      showLabels
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#1a1a1a',
        borderTop: '1px solid #333',
      }}
    >
      <BottomNavigationAction
        label="Профиль"
        value="/profile"
        icon={<PersonIcon />}
      />
      <BottomNavigationAction
        label="Портфолио"
        value="/portfolio"
        icon={<InventoryIcon />}
      />
      <BottomNavigationAction
        label="Тренды"
        value="/trends"
        icon={<ShowChartIcon />}
      />
    </MuiBottomNavigation>
  )
}
