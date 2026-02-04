import { Box, Grid, Paper, Typography } from '@mui/material'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'
import { Tooltip } from '@mui/material'

interface StatBlockProps {
  title: string
  value: string
  change?: string
  changePercent?: string
  isPositive?: boolean
  helpText?: string
}

function StatBlock({
  title,
  value,
  change,
  changePercent,
  isPositive,
  helpText,
}: StatBlockProps) {
  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 4,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          mb: 1.5,
          minHeight: 24,
        }}
      >
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>
        {helpText && (
          <Tooltip title={helpText}>
            <HelpOutlineIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          </Tooltip>
        )}
      </Box>
      <Typography variant="h5" component="div" sx={{ mb: (change || changePercent) ? 1 : 0 }}>
        {value}
      </Typography>
      {changePercent ? (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            color: isPositive ? 'success.main' : 'error.main',
            minHeight: 24,
          }}
        >
          <Typography variant="body2" component="span">
            {changePercent}
          </Typography>
        </Box>
      ) : change ? (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            color: isPositive ? 'success.main' : 'error.main',
            minHeight: 24,
          }}
        >
          <Typography variant="body2">{change}</Typography>
        </Box>
      ) : (
        <Box sx={{ minHeight: 24 }} />
      )}
    </Paper>
  )
}

interface PortfolioStatsProps {
  view?: 'stat' | 'active' | 'sold'
}

export function PortfolioStats({ view = 'active' }: PortfolioStatsProps) {
  // TODO: Заменить на реальные данные из API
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

  const activeStats = {
    invested: 17000,
    currentValue: 23103.92,
    profit: 6103.92,
    profitPercent: 35.91,
    netProfit: 3093.48,
    netProfitPercent: 18.2,
  }

  const soldStats = {
    invested: 2500,
    totalSold: 5500,
    profit: 3000,
    profitPercent: 120,
    netProfit: 2283.5,
    netProfitPercent: 91.34,
  }

  const stats = view === 'sold' ? soldStats : activeStats

  return (
    <Grid container spacing={1} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex' }}>
        <StatBlock title="Инвестировано" value={formatCurrency(stats.invested)} />
      </Grid>
      <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex' }}>
        {view === 'sold' ? (
          <StatBlock
            title="Всего продано"
            value={formatCurrency((stats as typeof soldStats).totalSold)}
          />
        ) : (
          <StatBlock
            title="Стоимость сейчас"
            value={formatCurrency((stats as typeof activeStats).currentValue)}
            helpText="Текущая стоимость всех предметов в портфолио"
          />
        )}
      </Grid>
      <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex' }}>
        <StatBlock
          title="Прибыль"
          value={formatCurrency(stats.profit)}
          changePercent={formatPercent(stats.profitPercent)}
          isPositive={true}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex' }}>
        <StatBlock
          title="Чистая прибыль"
          value={formatCurrency(stats.netProfit)}
          changePercent={formatPercent(stats.netProfitPercent)}
          isPositive={true}
        />
      </Grid>
    </Grid>
  )
}
