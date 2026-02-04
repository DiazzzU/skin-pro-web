import { AppBar, Toolbar, Typography, Box, Avatar, Tabs, Tab } from '@mui/material'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import PersonIcon from '@mui/icons-material/Person'
import InventoryIcon from '@mui/icons-material/Inventory'
import ShowChartIcon from '@mui/icons-material/ShowChart'
import { PortfolioSettingsMenu } from './PortfolioSettingsMenu'

export function Header() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const getTabValue = () => {
    if (location.pathname.startsWith('/profile')) return '/profile'
    if (location.pathname.startsWith('/portfolio')) return '/portfolio'
    if (location.pathname.startsWith('/trends')) return '/trends'
    return '/portfolio'
  }

  const handleTabChange = (_: React.SyntheticEvent, newValue: string) => {
    navigate(newValue)
  }

  return (
    <AppBar position="static" sx={{ backgroundColor: '#1a1a1a' }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ mr: 4 }}>
          Skin Pro
        </Typography>
        <Tabs
          value={getTabValue()}
          onChange={handleTabChange}
          sx={{ flexGrow: 1 }}
          textColor="inherit"
          indicatorColor="primary"
        >
          <Tab
            icon={<PersonIcon />}
            iconPosition="start"
            label="Профиль"
            value="/profile"
            sx={{ minHeight: 64 }}
          />
          <Tab
            icon={<InventoryIcon />}
            iconPosition="start"
            label="Портфолио"
            value="/portfolio"
            sx={{ minHeight: 64 }}
          />
          <Tab
            icon={<ShowChartIcon />}
            iconPosition="start"
            label="Тренды"
            value="/trends"
            sx={{ minHeight: 64 }}
          />
        </Tabs>
        {user && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {location.pathname.startsWith('/portfolio') && (
              <PortfolioSettingsMenu />
            )}
            <Typography variant="body2">{user.name}</Typography>
            <Avatar sx={{ width: 32, height: 32 }}>
              {user.name.charAt(0).toUpperCase()}
            </Avatar>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  )
}
