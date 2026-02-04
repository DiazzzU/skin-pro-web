import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
} from '@mui/material'
import { usePortfolio } from '../contexts/PortfolioContext'

interface PortfolioFormModalProps {
  open: boolean
  onClose: () => void
  portfolio?: { id: string; name: string; icon?: string } | null
}

export function PortfolioFormModal({
  open,
  onClose,
  portfolio,
}: PortfolioFormModalProps) {
  const { createPortfolio, updatePortfolio } = usePortfolio()
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const isEdit = !!portfolio

  useEffect(() => {
    if (open) {
      if (portfolio) {
        setName(portfolio.name)
        setIcon(portfolio.icon || '')
      } else {
        setName('')
        setIcon('')
      }
      setError('')
    }
  }, [open, portfolio])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Название обязательно')
      return
    }

    setLoading(true)
    try {
      if (isEdit) {
        await updatePortfolio(portfolio.id, name.trim(), icon.trim() || undefined)
      } else {
        await createPortfolio(name.trim(), icon.trim() || undefined)
      }
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при сохранении')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          {isEdit ? 'Редактировать портфолио' : 'Создать новое портфолио'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              label="Название"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
              required
              error={!!error}
              helperText={error}
              autoFocus
            />
            <TextField
              label="Иконка (URL)"
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              fullWidth
              placeholder="https://example.com/icon.png"
              helperText="Необязательно. URL изображения для иконки портфолио"
            />
            {icon && (
              <Box
                component="img"
                src={icon}
                alt="Preview"
                sx={{
                  width: 64,
                  height: 64,
                  objectFit: 'contain',
                  border: '1px solid #333',
                  borderRadius: 1,
                }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={loading}>
            Отмена
          </Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Сохранение...' : isEdit ? 'Сохранить' : 'Создать'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
