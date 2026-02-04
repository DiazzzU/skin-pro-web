import { useState } from 'react'
import {
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material'
import SettingsIcon from '@mui/icons-material/Settings'
import FileUploadIcon from '@mui/icons-material/FileUpload'
import { PortfolioSettingsModal } from './PortfolioSettingsModal'
import { ImportItemsModal } from './ImportItemsModal'

export function PortfolioSettingsMenu() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleSettings = () => {
    setSettingsOpen(true)
    handleMenuClose()
  }

  const handleImport = () => {
    setImportOpen(true)
    handleMenuClose()
  }

  return (
    <>
      <IconButton onClick={handleMenuOpen} color="inherit">
        <SettingsIcon />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleSettings}>
          <ListItemIcon>
            <SettingsIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Настройки портфолио</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleImport}>
          <ListItemIcon>
            <FileUploadIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Импорт предметов</ListItemText>
        </MenuItem>
      </Menu>

      <PortfolioSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />

      <ImportItemsModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
      />
    </>
  )
}
