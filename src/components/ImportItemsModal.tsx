import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Alert,
  Tabs,
  Tab,
  TextField,
  Link as MuiLink,
} from '@mui/material'
import FileUploadIcon from '@mui/icons-material/FileUpload'
import DescriptionIcon from '@mui/icons-material/Description'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'

interface ImportItemsModalProps {
  open: boolean
  onClose: () => void
}

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`import-tabpanel-${index}`}
      aria-labelledby={`import-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  )
}

export function ImportItemsModal({
  open,
  onClose,
}: ImportItemsModalProps) {
  const [tabValue, setTabValue] = useState(0)
  const [file, setFile] = useState<File | null>(null)
  const [jsonText, setJsonText] = useState('')
  const [steamTradeUrl, setSteamTradeUrl] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.type === 'application/json' || selectedFile.name.endsWith('.json')) {
        setFile(selectedFile)
        setError('')
      } else {
        setError('Пожалуйста, выберите JSON файл')
      }
    }
  }

  const validateSteamTradeUrl = (url: string): boolean => {
    // Проверка формата Steam trade URL
    const steamTradeUrlPattern = /^https?:\/\/(steamcommunity\.com\/tradeoffer\/\d+|steamcommunity\.com\/profiles\/\d+\/tradeoffers\/sent\/\d+)/i
    return steamTradeUrlPattern.test(url.trim())
  }

  const handleImport = async () => {
    setError('')
    setLoading(true)

    try {
      let data: any[]

      if (tabValue === 0) {
        // Импорт через Steam trade ссылку
        if (!steamTradeUrl.trim()) {
          setError('Введите Steam trade ссылку')
          setLoading(false)
          return
        }

        if (!validateSteamTradeUrl(steamTradeUrl)) {
          setError('Неверный формат Steam trade ссылки')
          setLoading(false)
          return
        }

        // TODO: Отправить ссылку на API для парсинга
        console.log('Importing from Steam trade URL:', steamTradeUrl)
        
        // Имитация успешного импорта
        setTimeout(() => {
          setLoading(false)
          onClose()
          // TODO: Показать уведомление об успехе
        }, 2000)
        return
      } else if (tabValue === 1) {
        // Импорт из файла
        if (!file) {
          setError('Выберите файл')
          setLoading(false)
          return
        }

        const text = await file.text()
        data = JSON.parse(text)
      } else {
        // Импорт из текста
        if (!jsonText.trim()) {
          setError('Введите JSON данные')
          setLoading(false)
          return
        }

        data = JSON.parse(jsonText)
      }

      // TODO: Отправить данные на API
      console.log('Importing items:', data)
      
      // Валидация структуры данных
      if (!Array.isArray(data)) {
        setError('JSON должен содержать массив предметов')
        setLoading(false)
        return
      }

      // Имитация успешного импорта
      setTimeout(() => {
        setLoading(false)
        onClose()
        // TODO: Показать уведомление об успехе
      }, 1000)
    } catch (err: any) {
      setError(err.message || 'Ошибка при импорте данных')
      setLoading(false)
    }
  }

  const handleClose = () => {
    setFile(null)
    setJsonText('')
    setSteamTradeUrl('')
    setError('')
    setTabValue(0)
    onClose()
  }

  const isImportDisabled = () => {
    if (tabValue === 0) return !steamTradeUrl.trim()
    if (tabValue === 1) return !file
    return !jsonText.trim()
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Импорт предметов</DialogTitle>
      <DialogContent>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={tabValue}
            onChange={(_, newValue) => setTabValue(newValue)}
          >
            <Tab icon={<ShoppingCartIcon />} iconPosition="start" label="Steam Trade" />
            <Tab icon={<FileUploadIcon />} iconPosition="start" label="Из файла" />
            <Tab icon={<DescriptionIcon />} iconPosition="start" label="Из текста" />
          </Tabs>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        <TabPanel value={tabValue} index={0}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Вставьте ссылку на Steam trade предложение
            </Typography>
            <TextField
              fullWidth
              value={steamTradeUrl}
              onChange={(e) => setSteamTradeUrl(e.target.value)}
              placeholder="https://steamcommunity.com/tradeoffer/1234567890"
              size="small"
            />
            <Alert severity="info">
              <Typography variant="body2">
                Скопируйте ссылку на trade предложение из Steam. Предметы будут автоматически импортированы из предложения.
              </Typography>
            </Alert>
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Как получить ссылку:
              </Typography>
              <Typography variant="body2" component="div" sx={{ pl: 2 }}>
                1. Откройте Steam и перейдите в раздел Trade Offers<br />
                2. Откройте нужное trade предложение<br />
                3. Скопируйте ссылку из адресной строки браузера
              </Typography>
            </Box>
          </Box>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Выберите JSON файл с данными предметов
            </Typography>
            <Button
              variant="outlined"
              component="label"
              startIcon={<FileUploadIcon />}
              fullWidth
            >
              {file ? file.name : 'Выбрать файл'}
              <input
                type="file"
                hidden
                accept=".json,application/json"
                onChange={handleFileChange}
              />
            </Button>
            {file && (
              <Typography variant="caption" color="text.secondary">
                Размер файла: {(file.size / 1024).toFixed(2)} KB
              </Typography>
            )}
            <Alert severity="info" sx={{ mt: 1 }}>
              <Typography variant="body2">
                Формат JSON: массив объектов с полями name, priceBuy, quantity и т.д.
              </Typography>
            </Alert>
          </Box>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Вставьте JSON данные в поле ниже
            </Typography>
            <TextField
              multiline
              rows={10}
              fullWidth
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              placeholder='[{"name": "AK-47 | Redline", "priceBuy": 1000, "quantity": 1}, ...]'
              sx={{
                fontFamily: 'monospace',
                '& .MuiInputBase-input': {
                  fontFamily: 'monospace',
                  fontSize: '0.875rem',
                },
              }}
            />
            <Alert severity="info">
              <Typography variant="body2">
                Формат: массив объектов JSON. Каждый объект должен содержать поля:
                name, priceBuy, quantity (опционально: icon, priceNow)
              </Typography>
            </Alert>
          </Box>
        </TabPanel>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>
          Отмена
        </Button>
        <Button
          onClick={handleImport}
          variant="contained"
          disabled={loading || isImportDisabled()}
        >
          {loading ? 'Импорт...' : 'Импортировать'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
