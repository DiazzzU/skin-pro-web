import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Box,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import ArchiveIcon from '@mui/icons-material/Archive'
import NotificationsIcon from '@mui/icons-material/Notifications'
import DeleteIcon from '@mui/icons-material/Delete'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'

interface Skin {
  id: string
  name: string
  icon: string
  quantity: number
  priceBuy: number
  priceNow?: number // Для активных
  priceSold?: number // Для проданных
  totalInvest: number
  totalInvestNow?: number // Для активных
  totalSold?: number // Для проданных
  profitPercent: number
  profit: number
  profitWithoutFees: number
}

interface SkinsTableProps {
  view: 'stat' | 'active' | 'sold'
  searchQuery: string
}

export function SkinsTable({ view, searchQuery }: SkinsTableProps) {
  // TODO: Заменить на реальные данные из API
  const mockActiveData: Skin[] = [
    {
      id: '1',
      name: '★ Survival Knife | Slaughter (Factory New)',
      icon: 'https://community.akamai.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLQJf0PLGeC597dGJjoWJhfbLP7LWnn9u5MRjjeyPrIiijge3_xdtYjj3J4aTJwBrZlDQ-ALtxru50ZXv6smdyidm6yEn4mGdwUJ5HT1E9w/360fx360f',
      quantity: 1,
      priceBuy: 12000,
      priceNow: 15681.66,
      totalInvest: 12000,
      totalInvestNow: 15681.66,
      profitPercent: 30.68,
      profit: 3681.66,
      profitWithoutFees: 1638.34,
    },
    {
      id: '2',
      name: 'Fever Case',
      icon: 'https://community.fastly.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXU5A1PIYQNqhpOSV-fRPasw8rsUFJ5KBFZv668FFQ1naqRJGUXvdnnwITTxKH2YejTkjJSucEo37jE9tT33wHl-UVrYG77I9KLMlhpPd_t_bY/360fx360f',
      quantity: 100,
      priceBuy: 50,
      priceNow: 74.22,
      totalInvest: 5000,
      totalInvestNow: 7422.26,
      profitPercent: 48.45,
      profit: 2422.26,
      profitWithoutFees: 1455.14,
    },
  ]

  const mockSoldData: Skin[] = [
    {
      id: '3',
      name: 'Fever Case',
      icon: 'https://community.fastly.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXU5A1PIYQNqhpOSV-fRPasw8rsUFJ5KBFZv668FFQ1naqRJGUXvdnnwITTxKH2YejTkjJSucEo37jE9tT33wHl-UVrYG77I9KLMlhpPd_t_bY/360fx360f',
      quantity: 50,
      priceBuy: 50,
      priceSold: 110,
      totalInvest: 2500,
      totalSold: 5500,
      profitPercent: 120,
      profit: 3000,
      profitWithoutFees: 2283.5,
    },
  ]

  const mockData = view === 'sold' ? mockSoldData : mockActiveData

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const formatPercent = (value: number) => {
    const rounded = Math.round(value * 100) / 100
    return `${value > 0 ? '+' : ''}${rounded}%`
  }

  const filteredData = mockData.filter((skin) =>
    skin.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Иконка</TableCell>
            <TableCell>Название</TableCell>
            <TableCell>Количество</TableCell>
            <TableCell>Цена покупки</TableCell>
            {view === 'sold' ? (
              <>
                <TableCell>Цена продажи</TableCell>
                <TableCell>Потрачено</TableCell>
                <TableCell>Разница</TableCell>
              </>
            ) : (
              <>
                <TableCell>Цена сейчас</TableCell>
                <TableCell>Потрачено</TableCell>
                <TableCell>Состояние</TableCell>
                <TableCell>Разница</TableCell>
              </>
            )}
            <TableCell>Прибыль</TableCell>
            <TableCell>Чистая прибыль</TableCell>
            <TableCell align="right">Действия</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredData.map((skin) => (
            <TableRow key={skin.id}>
              <TableCell>
                <Box
                  component="img"
                  src={skin.icon}
                  alt={skin.name}
                  sx={{ width: 50, height: 50 }}
                />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box component="a" href="#" target="_blank">
                    <OpenInNewIcon sx={{ fontSize: 16 }} />
                  </Box>
                  {skin.name}
                </Box>
              </TableCell>
              <TableCell>{skin.quantity}</TableCell>
              <TableCell>{formatCurrency(skin.priceBuy)}</TableCell>
              {view === 'sold' ? (
                <>
                  <TableCell>{formatCurrency(skin.priceSold || 0)}</TableCell>
                  <TableCell>{formatCurrency(skin.totalInvest)}</TableCell>
                  <TableCell
                    sx={{
                      color: skin.profitPercent > 0 ? 'success.main' : 'error.main',
                    }}
                  >
                    {formatPercent(skin.profitPercent)}
                  </TableCell>
                </>
              ) : (
                <>
                  <TableCell>{formatCurrency(skin.priceNow || 0)}</TableCell>
                  <TableCell>{formatCurrency(skin.totalInvest)}</TableCell>
                  <TableCell>{formatCurrency(skin.totalInvestNow || 0)}</TableCell>
                  <TableCell
                    sx={{
                      color: skin.profitPercent > 0 ? 'success.main' : 'error.main',
                    }}
                  >
                    {formatPercent(skin.profitPercent)}
                  </TableCell>
                </>
              )}
              <TableCell
                sx={{
                  color: skin.profit > 0 ? 'success.main' : 'error.main',
                }}
              >
                {formatCurrency(skin.profit)}
              </TableCell>
              <TableCell
                sx={{
                  color:
                    skin.profitWithoutFees > 0 ? 'success.main' : 'error.main',
                }}
              >
                {formatCurrency(skin.profitWithoutFees)}
              </TableCell>
              <TableCell align="right">
                <IconButton size="small" title="Редактировать">
                  <EditIcon fontSize="small" />
                </IconButton>
                {view !== 'sold' && (
                  <IconButton size="small" title="Архивировать">
                    <ArchiveIcon fontSize="small" />
                  </IconButton>
                )}
                <IconButton size="small" title="Уведомления">
                  <NotificationsIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" title="Удалить">
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
