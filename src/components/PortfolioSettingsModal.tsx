import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  Divider,
  Switch,
  FormControlLabel,
  Alert,
} from '@mui/material'
import { usePortfolio } from '../contexts/PortfolioContext'
import { DeleteConfirmDialog } from './DeleteConfirmDialog'

interface PortfolioSettingsModalProps {
  open: boolean
  onClose: () => void
}

export function PortfolioSettingsModal({
  open,
  onClose,
}: PortfolioSettingsModalProps) {
  const { currentPortfolio, updatePortfolio, deletePortfolio } = usePortfolio()
  const [portfolioName, setPortfolioName] = useState('')
  const [currency, setCurrency] = useState('RUB')
  const [autoUpdate, setAutoUpdate] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (open) {
      if (currentPortfolio) {
        setPortfolioName(currentPortfolio.name)
        // Загружаем настройки из localStorage (пока API не готов)
        try {
          const savedSettings = localStorage.getItem(`portfolio_settings_${currentPortfolio.id}`)
          if (savedSettings) {
            const settings = JSON.parse(savedSettings)
            setCurrency(settings.currency || 'RUB')
            setAutoUpdate(settings.autoUpdate !== undefined ? settings.autoUpdate : true)
            setNotifications(settings.notifications !== undefined ? settings.notifications : true)
          }
        } catch (e) {
          console.error('Failed to load settings:', e)
        }
        setError('')
      } else {
        setError('Портфолио не найдено')
      }
    }
  }, [open, currentPortfolio])

  const handleSave = async () => {
    if (!currentPortfolio) {
      setError('Портфолио не найдено')
      return
    }

    setError('')
    
    if (!portfolioName.trim()) {
      setError('Название портфолио обязательно')
      return
    }

    setLoading(true)
    try {
      // Обновляем название портфолио
      if (portfolioName.trim() !== currentPortfolio.name) {
        await updatePortfolio(currentPortfolio.id, portfolioName.trim())
      }
      
      // TODO: Сохранить остальные настройки через API (валюту, autoUpdate, notifications)
      // Пока сохраняем в localStorage для демонстрации
      const settings = {
        currency,
        autoUpdate,
        notifications,
        portfolioId: currentPortfolio.id,
      }
      localStorage.setItem(`portfolio_settings_${currentPortfolio.id}`, JSON.stringify(settings))
      console.log('Saving settings:', settings)
      
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Ошибка при сохранении')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!currentPortfolio) return
    
    setLoading(true)
    try {
      await deletePortfolio(currentPortfolio.id)
      setDeleteDialogOpen(false)
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при удалении')
    } finally {
      setLoading(false)
    }
  }

  if (!currentPortfolio) {
    return (
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle>Настройки портфолио</DialogTitle>
        <DialogContent>
          <Alert severity="error">
            Портфолио не найдено. Создайте портфолио, чтобы использовать настройки.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Закрыть</Button>
        </DialogActions>
      </Dialog>
    )
  }

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle>Настройки портфолио</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
            {error && (
              <Alert severity="error" onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            <Box>
              <Typography variant="subtitle1" gutterBottom>
                Название портфолио
              </Typography>
              <TextField
                fullWidth
                value={portfolioName}
                onChange={(e) => setPortfolioName(e.target.value)}
                placeholder="Введите название портфолио"
                size="small"
              />
            </Box>

            <Divider />

            <Box>
              <Typography variant="subtitle1" gutterBottom>
                Валюта
              </Typography>
              <TextField
                select
                fullWidth
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                SelectProps={{
                  native: true,
                }}
                size="small"
              >
                <option value="RUB">RUB (₽)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </TextField>
            </Box>

            <Divider />

            <Box>
              <Typography variant="subtitle1" gutterBottom>
                Общие настройки
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={autoUpdate}
                    onChange={(e) => setAutoUpdate(e.target.checked)}
                  />
                }
                label="Автоматическое обновление цен"
              />
              <Box sx={{ mt: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Цены будут обновляться автоматически каждые 5 минут
                </Typography>
              </Box>
            </Box>

            <Divider />

            <Box>
              <Typography variant="subtitle1" gutterBottom>
                Уведомления
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                  />
                }
                label="Уведомления о достижении целевой цены"
              />
              <Box sx={{ mt: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Получать уведомления, когда цена предмета достигает заданного значения
                </Typography>
              </Box>
            </Box>

            <Divider />

            <Box>
              <Typography variant="subtitle1" gutterBottom color="error">
                Опасная зона
              </Typography>
              <Button
                variant="outlined"
                color="error"
                onClick={() => setDeleteDialogOpen(true)}
                fullWidth
              >
                Удалить портфолио
              </Button>
              <Box sx={{ mt: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Это действие нельзя отменить. Все предметы в портфолио будут удалены.
                </Typography>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={loading}>
            Отмена
          </Button>
          <Button onClick={handleSave} variant="contained" disabled={loading}>
            {loading ? 'Сохранение...' : 'Сохранить'}
          </Button>
        </DialogActions>
      </Dialog>

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDelete}
        title="Удалить портфолио?"
        message={`Вы уверены, что хотите удалить портфолио "${currentPortfolio.name}"? Это действие нельзя отменить. Все предметы в портфолио будут удалены.`}
      />
    </>
  )
}
