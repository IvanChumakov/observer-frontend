import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  Typography,
  Stack,
  alpha,
  Chip
} from '@mui/material'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import DnsRoundedIcon from '@mui/icons-material/DnsRounded'
import { authFetch } from './api'

function Home() {
  const [services, setServices] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [addName, setAddName] = useState('')
  const [addPort, setAddPort] = useState('')
  const [addAddress, setAddAddress] = useState('')

  const navigate = useNavigate()

  const fetchServices = async () => {
    try {
      const response = await authFetch('https://24observer.ru/api/service')
      if (!response.ok) throw new Error('Ошибка загрузки данных')
      const data = await response.json()
      setServices(data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchServices()
  }, [])

  const handleAddSubmit = async () => {
    if (!addName || !addPort || !addAddress) {
      alert('Заполните все поля')
      return
    }

    try {
      const port = parseInt(addPort, 10)
      const response = await authFetch('https://24observer.ru/api/service', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: addName, port, address: addAddress })
      })
      if (!response.ok) throw new Error('Ошибка при добавлении')
      setShowAddModal(false)
      setAddName('')
      setAddPort('')
      setAddAddress('')
      fetchServices()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleRowClick = (serviceId) => {
    navigate(`/service/${serviceId}`)
  }

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Container disableGutters maxWidth={false}>
        <Paper
          sx={{
            p: { xs: 2.5, md: 3.5 },
            mb: 3,
            borderRadius: 0,
            background:
              'linear-gradient(135deg, rgba(124, 140, 255, 0.14) 0%, rgba(18, 26, 45, 0.96) 42%, rgba(54, 207, 201, 0.08) 100%)'
          }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            alignItems={{ xs: 'flex-start', md: 'center' }}
            justifyContent="space-between"
          >
            <Box>
              <Typography variant="overline" sx={{ color: 'primary.light', letterSpacing: '0.08em' }}>
                Dashboard
              </Typography>
              <Typography variant="h3" sx={{ mt: 0.5, mb: 1 }}>
                Список сервисов
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720 }}>
                Централизованный список сервисов для мониторинга, управления параметрами и перехода к ручным healthcheck.
              </Typography>
            </Box>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Chip
                icon={<DnsRoundedIcon />}
                label={`${services.length} ${services.length === 1 ? 'сервис' : services.length < 5 ? 'сервиса' : 'сервисов'}`}
                sx={{
                  height: 44,
                  px: 1,
                  borderRadius: 3,
                  backgroundColor: alpha('#ffffff', 0.05),
                  border: `1px solid ${alpha('#ffffff', 0.08)}`
                }}
              />
              <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => setShowAddModal(true)}>
                Добавить сервис
              </Button>
            </Stack>
          </Stack>
        </Paper>

        <TableContainer
          component={Paper}
          sx={{
            width: '100%',
            overflow: 'hidden',
            backgroundColor: alpha('#121a2d', 0.9)
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell width="80">ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell width="120">Port</TableCell>
                <TableCell>Address</TableCell>
                <TableCell align="right" width="110">Открыть</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {services.length ? (
                services.map((service) => (
                  <TableRow
                    key={service.id}
                    hover
                    onClick={() => handleRowClick(service.id)}
                    sx={{
                      cursor: 'pointer',
                      '&:hover': {
                        backgroundColor: alpha('#7c8cff', 0.08)
                      }
                    }}
                  >
                    <TableCell sx={{ color: 'text.secondary', fontWeight: 600 }}>#{service.id}</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>{service.name}</TableCell>
                    <TableCell>{service.port}</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>{service.address}</TableCell>
                    <TableCell align="right">
                      <Button variant="text" endIcon={<ChevronRightRoundedIcon />}>
                        Детали
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} sx={{ py: 8, textAlign: 'center' }}>
                    <Typography variant="h6">Сервисы не найдены</Typography>
                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                      Добавьте первый сервис, чтобы он появился в списке.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Dialog open={showAddModal} onClose={() => setShowAddModal(false)} fullWidth maxWidth="sm">
          <DialogTitle>Добавить сервис</DialogTitle>
          <DialogContent>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Укажите базовые параметры для мониторинга нового сервиса.
            </Typography>
            <Stack spacing={2}>
              <TextField
                autoFocus
                margin="dense"
                label="Название"
                fullWidth
                value={addName}
                onChange={(e) => setAddName(e.target.value)}
              />
              <TextField
                margin="dense"
                label="Порт"
                type="number"
                fullWidth
                value={addPort}
                onChange={(e) => setAddPort(e.target.value)}
              />
              <TextField
                margin="dense"
                label="Адрес"
                fullWidth
                value={addAddress}
                onChange={(e) => setAddAddress(e.target.value)}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button variant="text" onClick={() => setShowAddModal(false)}>
              Отмена
            </Button>
            <Button variant="contained" onClick={handleAddSubmit}>
              Добавить
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  )
}

export default Home
