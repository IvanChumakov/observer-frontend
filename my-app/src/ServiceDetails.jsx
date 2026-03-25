import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Stack,
  Divider,
  alpha,
  Chip
} from '@mui/material'
import MonitorHeartRoundedIcon from '@mui/icons-material/MonitorHeartRounded'
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import { authFetch } from './api'

function ServiceDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [service, setService] = useState(null)
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false)
  const [selectedTime, setSelectedTime] = useState('5m')
  const [showUpdateModal, setShowUpdateModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [updateName, setUpdateName] = useState('')
  const [updatePort, setUpdatePort] = useState('')
  const [updateAddress, setUpdateAddress] = useState('')

  useEffect(() => {
    const fetchServiceById = async () => {
      try {
        const response = await authFetch(`https://24observer.ru/api/service/${id}`)
        if (!response.ok) throw new Error('Ошибка загрузки сервиса')
        setService(await response.json())
      } catch (error) {
        console.error(error)
      }
    }

    fetchServiceById()
  }, [id])

  useEffect(() => {
    if (service) {
      setUpdateName(service.name)
      setUpdatePort(service.port)
      setUpdateAddress(service.address)
    }
  }, [service])

  const handleHealthcheck = async () => {
    try {
      const response = await authFetch(`https://24observer.ru/api/healthcheck/${id}`, { method: 'POST' })
      if (!response.ok) throw new Error('Ошибка Healthcheck')
      setSnackbarMessage('Healthcheck отправлен')
      setSnackbarOpen(true)
    } catch (error) {
      setSnackbarMessage(`Ошибка: ${error.message}`)
      setSnackbarOpen(true)
    }
  }

  const handleScheduleSubmit = async () => {
    try {
      const response = await authFetch(`https://24observer.ru/api/scheduled-healthcheck/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ time: selectedTime })
      })
      if (!response.ok) throw new Error('Ошибка сохранения расписания')
      setSnackbarMessage('Расписание сохранено')
      setSnackbarOpen(true)
    } catch (error) {
      setSnackbarMessage(`Ошибка: ${error.message}`)
      setSnackbarOpen(true)
    } finally {
      setScheduleModalOpen(false)
    }
  }

  const handleScheduleDelete = async () => {
    if (!window.confirm('Вы уверены, что хотите удалить расписание?')) return
    try {
      const response = await authFetch(`https://24observer.ru/api/schedule/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Ошибка удаления расписания')
      setSnackbarMessage('Расписание удалено')
      setSnackbarOpen(true)
    } catch (error) {
      setSnackbarMessage(`Ошибка: ${error.message}`)
      setSnackbarOpen(true)
    }
  }

  const handleUpdateSubmit = async () => {
    if (!updateName || !updatePort || !updateAddress) {
      alert('Заполните все поля')
      return
    }

    try {
      const response = await authFetch('https://24observer.ru/api/service', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: service.id,
          name: updateName,
          port: parseInt(updatePort, 10),
          address: updateAddress
        })
      })
      if (!response.ok) throw new Error('Ошибка обновления сервиса')
      setSnackbarMessage('Сервис обновлён')
      setSnackbarOpen(true)
      setShowUpdateModal(false)
      setService((prev) => ({ ...prev, name: updateName, port: parseInt(updatePort, 10), address: updateAddress }))
    } catch (error) {
      setSnackbarMessage(`Ошибка: ${error.message}`)
      setSnackbarOpen(true)
    }
  }

  const handleDeleteSubmit = async () => {
    if (!window.confirm(`Удалить сервис ${service.name}?`)) return
    try {
      const url = new URL('https://24observer.ru/api/service')
      url.searchParams.append('id', service.id)
      const response = await authFetch(url.toString(), { method: 'DELETE' })
      if (!response.ok) throw new Error('Ошибка удаления сервиса')
      setSnackbarMessage('Сервис удалён')
      setSnackbarOpen(true)
      navigate(-1)
    } catch (error) {
      setSnackbarMessage(`Ошибка: ${error.message}`)
      setSnackbarOpen(true)
    }
  }

  const handleCloseSnackbar = (_, reason) => {
    if (reason === 'clickaway') return
    setSnackbarOpen(false)
  }

  if (!service) {
    return (
      <Container maxWidth="md">
        <Paper sx={{ p: 4, mt: 3, textAlign: 'center' }}>
          <Typography variant="h5">Загрузка...</Typography>
        </Paper>
      </Container>
    )
  }

  const actionButtons = [
    {
      label: 'Healthcheck',
      description: 'Запустить ручную проверку',
      icon: <MonitorHeartRoundedIcon />,
      onClick: handleHealthcheck,
      variant: 'contained',
      color: 'primary'
    },
    {
      label: 'Добавить расписание',
      description: 'Настроить периодический healthcheck',
      icon: <ScheduleRoundedIcon />,
      onClick: () => setScheduleModalOpen(true),
      variant: 'outlined',
      color: 'primary'
    },
    {
      label: 'Удалить расписание',
      description: 'Отключить периодические проверки',
      icon: <DeleteOutlineRoundedIcon />,
      onClick: handleScheduleDelete,
      variant: 'outlined',
      color: 'warning'
    },
    {
      label: 'Обновить сервис',
      description: 'Изменить имя, порт или адрес',
      icon: <EditRoundedIcon />,
      onClick: () => setShowUpdateModal(true),
      variant: 'outlined',
      color: 'secondary'
    },
    {
      label: 'Удалить сервис',
      description: 'Полностью убрать сервис из системы',
      icon: <DeleteOutlineRoundedIcon />,
      onClick: () => setShowDeleteModal(true),
      variant: 'contained',
      color: 'error'
    }
  ]

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 0, sm: 1 } }}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Button variant="text" startIcon={<ArrowBackRoundedIcon />} sx={{ mb: 1 }} onClick={() => navigate(-1)}>
            Назад
          </Button>
          <Typography variant="overline" sx={{ color: 'primary.light', letterSpacing: '0.08em' }}>
            Service details
          </Typography>
          <Typography variant="h3" sx={{ mt: 0.5, mb: 1 }}>
            {service.name}
          </Typography>
          <Typography color="text.secondary">
            Просмотр параметров сервиса и управление проверками.
          </Typography>
        </Box>
        <Chip
          label={`ID ${service.id}`}
          sx={{
            alignSelf: { xs: 'flex-start', md: 'center' },
            height: 42,
            px: 1.5,
            borderRadius: 0,
            backgroundColor: alpha('#7c8cff', 0.14),
            color: 'primary.light'
          }}
        />
      </Stack>

      <Stack spacing={3}>
        <Paper sx={{ p: { xs: 2.5, md: 3.25 }, borderRadius: 0 }}>
          <Stack spacing={2.25}>
            <Box>
              <Typography variant="h5">Основная информация</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                Конфигурация, используемая для мониторинга и сетевого обращения к сервису.
              </Typography>
            </Box>
            <Divider />
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <InfoCard label="Name" value={service.name} />
              <InfoCard label="Port" value={String(service.port)} />
              <InfoCard label="Address" value={service.address} wide />
            </Stack>
          </Stack>
        </Paper>

        <Paper sx={{ p: { xs: 2.5, md: 3.25 }, borderRadius: 0 }}>
          <Typography variant="h5">Действия</Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2.5 }}>
            Ручные операции и изменение параметров сервиса.
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
              gap: 2
            }}
          >
            {actionButtons.map((action) => (
              <Paper
                key={action.label}
                sx={{
                  p: 2.25,
                  borderRadius: 0,
                  backgroundColor: alpha('#ffffff', 0.02)
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="flex-start" justifyContent="space-between">
                  <Box>
                    <Typography variant="h6">{action.label}</Typography>
                    <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                      {action.description}
                    </Typography>
                  </Box>
                  <Box sx={{ color: action.color === 'secondary' ? 'secondary.main' : `${action.color}.main` }}>
                    {action.icon}
                  </Box>
                </Stack>
                <Button
                  sx={{ mt: 2 }}
                  fullWidth
                  variant={action.variant}
                  color={action.color}
                  onClick={action.onClick}
                >
                  {action.label}
                </Button>
              </Paper>
            ))}
          </Box>
        </Paper>
      </Stack>

      <Dialog open={scheduleModalOpen} onClose={() => setScheduleModalOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Выберите расписание</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Укажите интервал для запуска регулярного healthcheck.
          </Typography>
          <FormControl fullWidth>
            <InputLabel id="schedule-select-label">Период</InputLabel>
            <Select
              labelId="schedule-select-label"
              value={selectedTime}
              label="Период"
              onChange={(e) => setSelectedTime(e.target.value)}
            >
              <MenuItem value="1m">1 минута</MenuItem>
              <MenuItem value="5m">5 минут</MenuItem>
              <MenuItem value="15m">15 минут</MenuItem>
              <MenuItem value="1h">1 час</MenuItem>
              <MenuItem value="4h">4 часа</MenuItem>
              <MenuItem value="8h">8 часов</MenuItem>
              <MenuItem value="12h">12 часов</MenuItem>
              <MenuItem value="24h">24 часа</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button variant="text" onClick={() => setScheduleModalOpen(false)}>
            Отмена
          </Button>
          <Button variant="contained" onClick={handleScheduleSubmit}>
            Сохранить
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={showUpdateModal} onClose={() => setShowUpdateModal(false)} fullWidth maxWidth="sm">
        <DialogTitle>Обновить сервис</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Измените параметры подключения и отображения сервиса.
          </Typography>
          <Stack spacing={2}>
            <TextField fullWidth margin="dense" label="Название" value={updateName} onChange={(e) => setUpdateName(e.target.value)} />
            <TextField fullWidth margin="dense" label="Порт" type="number" value={updatePort} onChange={(e) => setUpdatePort(e.target.value)} />
            <TextField fullWidth margin="dense" label="Адрес" value={updateAddress} onChange={(e) => setUpdateAddress(e.target.value)} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button variant="text" onClick={() => setShowUpdateModal(false)}>
            Отмена
          </Button>
          <Button variant="contained" onClick={handleUpdateSubmit}>
            Обновить
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={showDeleteModal} onClose={() => setShowDeleteModal(false)} fullWidth maxWidth="xs">
        <DialogTitle>Удалить сервис</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary">
            Сервис <strong>{service.name}</strong> будет удалён без возможности восстановления.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button variant="text" onClick={() => setShowDeleteModal(false)}>
            Отмена
          </Button>
          <Button color="error" variant="contained" onClick={handleDeleteSubmit}>
            Удалить
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={handleCloseSnackbar} severity="info" variant="filled" sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  )
}

function InfoCard({ label, value, wide = false }) {
  return (
    <Paper
      sx={{
        p: 2.25,
        flex: wide ? 1.6 : 1,
        minHeight: 120,
        borderRadius: 0,
        backgroundColor: alpha('#ffffff', 0.02)
      }}
    >
      <Typography variant="overline" sx={{ color: 'text.secondary', letterSpacing: '0.08em' }}>
        {label}
      </Typography>
      <Typography variant="h6" sx={{ mt: 1, wordBreak: 'break-word' }}>
        {value}
      </Typography>
    </Paper>
  )
}

export default ServiceDetails
