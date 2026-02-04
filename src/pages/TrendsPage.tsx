import { Container, Box, Typography, Paper } from '@mui/material'

export function TrendsPage() {
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Тренды
        </Typography>
      </Box>

      <Paper sx={{ p: 3 }}>
        <Typography variant="body1" color="text.secondary">
          Страница трендов в разработке. Здесь будут отображаться графики и аналитика по ценам скинов.
        </Typography>
      </Paper>
    </Container>
  )
}
