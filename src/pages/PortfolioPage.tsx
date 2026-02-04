import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Container,
  Box,
  Typography,
  TextField,
  InputAdornment,
  ToggleButton,
  ToggleButtonGroup,
  Button,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import BarChartIcon from '@mui/icons-material/BarChart'
import InventoryIcon from '@mui/icons-material/Inventory'
import ArchiveIcon from '@mui/icons-material/Archive'
import AddIcon from '@mui/icons-material/Add'
import FileUploadIcon from '@mui/icons-material/FileUpload'
import { PortfolioStats } from '../components/PortfolioStats'
import { SkinsTable } from '../components/SkinsTable'
import { ImportItemsModal } from '../components/ImportItemsModal'
import { AddItemModal } from '../components/AddItemModal'

export function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const viewParam = searchParams.get('view') as 'stat' | 'active' | 'sold' | null
  const [view, setView] = useState<'stat' | 'active' | 'sold'>(
    viewParam || 'active'
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [importOpen, setImportOpen] = useState(false)
  const [addItemOpen, setAddItemOpen] = useState(false)

  useEffect(() => {
    if (viewParam && viewParam !== view) {
      setView(viewParam)
    } else if (!viewParam && view !== 'active') {
      setSearchParams({ view })
    }
  }, [viewParam])

  const handleViewChange = (newView: 'stat' | 'active' | 'sold') => {
    setView(newView)
    setSearchParams({ view: newView })
  }

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Портфолио
        </Typography>
      </Box>

      {/* Статистика портфолио */}
      <PortfolioStats view={view} />

      {/* Меню с фильтрами */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <TextField
          placeholder="Поиск по названию"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ flexGrow: 1, maxWidth: 400 }}
        />

        <ToggleButtonGroup
          value={view}
          exclusive
          onChange={(_, newView) => {
            if (newView !== null) handleViewChange(newView)
          }}
          size="small"
        >
          <ToggleButton value="stat">
            <BarChartIcon sx={{ mr: 1 }} />
            Статистика
          </ToggleButton>
          <ToggleButton value="active">
            <InventoryIcon sx={{ mr: 1 }} />
            Активные
          </ToggleButton>
          <ToggleButton value="sold">
            <ArchiveIcon sx={{ mr: 1 }} />
            Проданные
          </ToggleButton>
        </ToggleButtonGroup>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<FileUploadIcon />}
            onClick={() => setImportOpen(true)}
          >
            Импорт
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setAddItemOpen(true)}
          >
            Добавить предмет
          </Button>
        </Box>
      </Box>

      {/* Таблица скинов или статистика */}
      {view === 'stat' ? (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: 400,
            p: 4,
          }}
        >
          <Typography variant="h6" color="text.secondary">
            Статистика в процессе разработки
          </Typography>
        </Box>
      ) : (
        <SkinsTable view={view} searchQuery={searchQuery} />
      )}

      <ImportItemsModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
      />

      <AddItemModal
        open={addItemOpen}
        onClose={() => setAddItemOpen(false)}
        onSubmit={async (data) => {
          // TODO: Отправить данные на API
          console.log('Adding item:', data)
        }}
      />
    </Container>
  )
}
