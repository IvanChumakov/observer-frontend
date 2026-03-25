import React, { useState } from 'react'
import { Container, TextField, Button, Typography, Paper, Stack, Box, alpha } from '@mui/material'
import LockRoundedIcon from '@mui/icons-material/LockRounded'
import PersonAddAltRoundedIcon from '@mui/icons-material/PersonAddAltRounded'
import { useNavigate } from 'react-router-dom'

function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const endpoint = isLogin ? '/api/login' : '/api/register'
    const body = isLogin ? { login, password } : { email, login, password }

    try {
      const response = await fetch(`https://24observer.ru${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })
      if (!response.ok) throw new Error('Ошибка авторизации')
      const data = await response.json()
      localStorage.setItem('token', data.token)
      navigate('/')
    } catch (error) {
      console.error(error)
      alert(error.message)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 4
      }}
    >
      <Container maxWidth="sm">
        <Paper
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 0,
            overflow: 'hidden',
            position: 'relative',
            background:
              'linear-gradient(180deg, rgba(18,26,45,0.96) 0%, rgba(13,20,36,0.98) 100%)'
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at top right, rgba(124, 140, 255, 0.22), transparent 28%), radial-gradient(circle at top left, rgba(54, 207, 201, 0.14), transparent 24%)',
              pointerEvents: 'none'
            }}
          />

          <Stack spacing={3} sx={{ position: 'relative', zIndex: 1 }}>
            <Box>
              <Typography variant="overline" sx={{ color: 'primary.light', letterSpacing: '0.08em' }}>
                Observer
              </Typography>
              <Typography variant="h3" sx={{ mt: 0.5, mb: 1 }}>
                {isLogin ? 'Вход в систему' : 'Регистрация'}
              </Typography>
              <Typography color="text.secondary">
                Единая точка доступа к панели мониторинга и управлению healthcheck.
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'inline-flex',
                alignSelf: 'flex-start',
                px: 1.5,
                py: 0.75,
                borderRadius: 999,
                backgroundColor: alpha('#ffffff', 0.04),
                border: `1px solid ${alpha('#ffffff', 0.08)}`
              }}
            >
              {isLogin ? <LockRoundedIcon fontSize="small" /> : <PersonAddAltRoundedIcon fontSize="small" />}
              <Typography variant="body2" sx={{ ml: 1 }}>
                {isLogin ? 'Авторизация' : 'Создание аккаунта'}
              </Typography>
            </Box>

            <form onSubmit={handleSubmit}>
              <Stack spacing={2}>
                {!isLogin && (
                  <TextField
                    label="Email"
                    fullWidth
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                )}
                <TextField
                  label="Логин"
                  fullWidth
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                />
                <TextField
                  label="Пароль"
                  type="password"
                  fullWidth
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button type="submit" variant="contained" fullWidth sx={{ mt: 1 }}>
                  {isLogin ? 'Войти' : 'Создать аккаунт'}
                </Button>
              </Stack>
            </form>

            <Button onClick={() => setIsLogin(!isLogin)} fullWidth variant="text">
              {isLogin ? 'Создать аккаунт' : 'Уже есть аккаунт? Войти'}
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  )
}

export default Auth
