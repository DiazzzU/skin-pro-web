import { useState } from 'react'
import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  IconButton,
  Menu,
  ListItemIcon,
  ListItemText,
} from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import { usePortfolio } from '../contexts/PortfolioContext'
import { PortfolioFormModal } from './PortfolioFormModal'
import { DeleteConfirmDialog } from './DeleteConfirmDialog'

export function PortfolioSelector() {
  const {
    portfolios,
    currentPortfolio,
    setCurrentPortfolio,
    deletePortfolio,
  } = usePortfolio()
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedPortfolio, setSelectedPortfolio] = useState<{
    id: string
    name: string
    icon?: string
  } | null>(null)

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleEdit = () => {
    if (currentPortfolio) {
      setSelectedPortfolio({
        id: currentPortfolio.id,
        name: currentPortfolio.name,
        icon: currentPortfolio.icon,
      })
      setEditModalOpen(true)
    }
    handleMenuClose()
  }

  const handleDelete = () => {
    setDeleteDialogOpen(true)
    handleMenuClose()
  }

  const handleDeleteConfirm = async () => {
    if (currentPortfolio) {
      await deletePortfolio(currentPortfolio.id)
    }
    setDeleteDialogOpen(false)
  }

  const handleChange = (portfolioId: string) => {
    const portfolio = portfolios.find((p) => p.id === portfolioId)
    if (portfolio) {
      setCurrentPortfolio(portfolio)
    }
  }

  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 250 }}>
        <FormControl fullWidth size="small">
          <InputLabel id="portfolio-select-label">Портфолио</InputLabel>
          <Select
            labelId="portfolio-select-label"
            value={currentPortfolio?.id || ''}
            label="Портфолио"
            onChange={(e) => handleChange(e.target.value)}
          >
            {portfolios.map((portfolio) => (
              <MenuItem key={portfolio.id} value={portfolio.id}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {portfolio.icon && (
                    <Box
                      component="img"
                      src={portfolio.icon}
                      alt={portfolio.name}
                      sx={{ width: 20, height: 20 }}
                    />
                  )}
                  {portfolio.name}
                </Box>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <IconButton size="small" onClick={handleMenuOpen}>
          <MoreVertIcon />
        </IconButton>
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => setEditModalOpen(true)}>
          <ListItemIcon>
            <AddIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Создать новое</ListItemText>
        </MenuItem>
        {currentPortfolio && (
          <>
            <MenuItem onClick={handleEdit}>
              <ListItemIcon>
                <EditIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Редактировать</ListItemText>
            </MenuItem>
            <MenuItem onClick={handleDelete}>
              <ListItemIcon>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Удалить</ListItemText>
            </MenuItem>
          </>
        )}
      </Menu>

      <PortfolioFormModal
        open={editModalOpen}
        onClose={() => {
          setEditModalOpen(false)
          setSelectedPortfolio(null)
        }}
        portfolio={selectedPortfolio}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Удалить портфолио?"
        message={`Вы уверены, что хотите удалить портфолио "${currentPortfolio?.name}"? Это действие нельзя отменить.`}
      />
    </>
  )
}
