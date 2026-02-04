import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Autocomplete,
  IconButton,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'

interface ItemOption {
  id: string
  name: string
  icon: string
}

interface AddItemModalProps {
  open: boolean
  onClose: () => void
  onSubmit?: (data: {
    itemId: string
    quantity: number
    priceBuy: number
    note?: string
  }) => void
}

// TODO: Заменить на реальные данные из API
const mockItems: ItemOption[] = [
  {
    id: '1',
    name: 'Fever Case',
    icon: 'https://community.fastly.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXU5A1PIYQNqhpOSV-fRPasw8rsUFJ5KBFZv668FFQ1naqRJGUXvdnnwITTxKH2YejTkjJSucEo37jE9tT33wHl-UVrYG77I9KLMlhpPd_t_bY/360fx360f',
  },
  {
    id: '2',
    name: '★ Survival Knife | Slaughter (Factory New)',
    icon: 'https://community.akamai.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLQJf0PLGeC597dGJjoWJhfbLP7LWnn9u5MRjjeyPrIiijge3_xdtYjj3J4aTJwBrZlDQ-ALtxru50ZXv6smdyidm6yEn4mGdwUJ5HT1E9w/360fx360f',
  },
]

export function AddItemModal({ open, onClose, onSubmit }: AddItemModalProps) {
  const [selectedItem, setSelectedItem] = useState<ItemOption | null>(null)
  const [quantity, setQuantity] = useState<string>('1')
  const [priceBuy, setPriceBuy] = useState<string>('')
  const [note, setNote] = useState<string>('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleClose = () => {
    setSelectedItem(null)
    setQuantity('1')
    setPriceBuy('')
    setNote('')
    setError('')
    onClose()
  }

  const handleSubmit = async () => {
    setError('')

    if (!selectedItem) {
      setError('Выберите предмет')
      return
    }

    const quantityNum = parseFloat(quantity)
    const priceBuyNum = parseFloat(priceBuy.replace(',', '.'))

    if (!quantity || quantityNum <= 0) {
      setError('Введите корректное количество')
      return
    }

    if (!priceBuy || priceBuyNum <= 0) {
      setError('Введите корректную цену покупки')
      return
    }

    setLoading(true)
    try {
      if (onSubmit) {
        await onSubmit({
          itemId: selectedItem.id,
          quantity: quantityNum,
          priceBuy: priceBuyNum,
          note: note.trim() || undefined,
        })
      }
      handleClose()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при добавлении предмета')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Редактирование
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 2 }}>
          {error && (
            <Box
              sx={{
                p: 1.5,
                borderRadius: 1,
                bgcolor: 'error.dark',
                color: 'error.contrastText',
                fontSize: '0.875rem',
              }}
            >
              {error}
            </Box>
          )}

          <Autocomplete
            options={mockItems}
            value={selectedItem}
            onChange={(_, newValue) => setSelectedItem(newValue)}
            getOptionLabel={(option) => option.name}
            renderInput={(params) => (
              <TextField {...params} label="Предмет" placeholder="Введите название предмета" />
            )}
            renderOption={(props, option) => (
              <Box
                component="li"
                {...props}
                sx={{ display: 'flex', alignItems: 'center', gap: 2 }}
              >
                <Box
                  component="img"
                  src={option.icon}
                  alt={option.name}
                  sx={{ width: 40, height: 40, objectFit: 'contain' }}
                />
                {option.name}
              </Box>
            )}
            noOptionsText="Предмет не найден"
            fullWidth
          />

          <TextField
            label="Количество, шт."
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            fullWidth
            inputProps={{ min: 1, step: 1 }}
          />

          <TextField
            label="Цена покупки, ед."
            type="text"
            value={priceBuy}
            onChange={(e) => {
              const value = e.target.value.replace(/[^0-9,.]/g, '')
              setPriceBuy(value)
            }}
            placeholder="0,00"
            fullWidth
            helperText="Введите цену покупки за единицу"
          />

          <TextField
            label="Заметка"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            fullWidth
            multiline
            rows={3}
            placeholder="Дополнительная информация о предмете"
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} disabled={loading}>
          Отмена
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading || !selectedItem || !quantity || !priceBuy}
          sx={{
            background: 'linear-gradient(90deg, #1976d2 0%, #1565c0 100%)',
            minWidth: 200,
          }}
        >
          {loading ? 'Сохранение...' : 'Подтвердить'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
