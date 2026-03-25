import React from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  CssBaseline,
  Tooltip,
  Avatar,
  Button,
  Chip,
  alpha
} from '@mui/material'
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import DnsRoundedIcon from '@mui/icons-material/DnsRounded'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import logo from './assets/logo.jpg'
import WebSocketNotifier from './WebSocketNotifier'

const drawerWidth = 272

function Layout() {
  const location = useLocation()
  const navigate = useNavigate()

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardRoundedIcon />, path: '/', inProgress: false },
    { text: 'Services', icon: <DnsRoundedIcon />, path: '/services', inProgress: true },
    { text: 'Settings', icon: <SettingsRoundedIcon />, path: '/settings', inProgress: true }
  ]

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/auth')
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <CssBaseline />

      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar sx={{ minHeight: 72, px: { xs: 2, md: 3 } }}>
          <Link
            to="/"
            style={{ display: 'flex', alignItems: 'center', gap: 14, color: 'inherit' }}
          >
            <Avatar
              src={logo}
              alt="Observer"
              sx={{ width: 42, height: 42, boxShadow: '0 10px 24px rgba(0,0,0,0.28)' }}
            />
            <Box>
              <Typography variant="h6" component="div" sx={{ lineHeight: 1.1 }}>
                Observer
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Мониторинг и healthcheck сервисов
              </Typography>
            </Box>
          </Link>
          <Box sx={{ ml: 'auto' }}>
            <Button color="inherit" variant="outlined" startIcon={<LogoutRoundedIcon />} onClick={handleLogout}>
              Выйти
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' }
        }}
      >
        <Toolbar sx={{ minHeight: 72 }} />
        <Box sx={{ px: 2.25, py: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Box
            sx={{
              mb: 2,
              p: 2,
              borderRadius: 0,
              background: 'linear-gradient(180deg, rgba(124,140,255,0.14) 0%, rgba(54,207,201,0.08) 100%)',
              border: '1px solid rgba(154, 164, 199, 0.12)'
            }}
          >
            <Typography variant="overline" sx={{ color: 'text.secondary', letterSpacing: '0.08em' }}>
              Workspace
            </Typography>
            <Typography variant="h6" sx={{ mt: 0.5 }}>
              Control panel
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Управление сервисами и ручными проверками в одном интерфейсе.
            </Typography>
          </Box>

          <List sx={{ gap: 0.75, display: 'flex', flexDirection: 'column', p: 0 }}>
            {menuItems.map((item) => {
              const isSelected = location.pathname === item.path
              const button = (
                <ListItemButton
                  key={item.text}
                  component={item.inProgress ? 'div' : Link}
                  to={item.inProgress ? undefined : item.path}
                  disabled={item.inProgress}
                  selected={isSelected}
                  sx={{
                    borderRadius: 0,
                    minHeight: 52,
                    opacity: item.inProgress ? 0.55 : 1,
                    border: '1px solid transparent',
                    '&.Mui-selected': {
                      backgroundColor: alpha('#7c8cff', 0.16),
                      borderColor: alpha('#7c8cff', 0.22),
                      '&:hover': {
                        backgroundColor: alpha('#7c8cff', 0.22)
                      },
                      '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
                        color: '#eef2ff'
                      }
                    },
                    '&:hover': {
                      backgroundColor: item.inProgress ? 'inherit' : alpha('#ffffff', 0.04)
                    }
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: isSelected ? 'primary.main' : 'text.secondary' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    secondary={item.inProgress ? 'Скоро' : undefined}
                    primaryTypographyProps={{ fontWeight: 600 }}
                    secondaryTypographyProps={{ fontSize: '0.78rem' }}
                  />
                  {item.inProgress && <Chip label="WIP" size="small" color="default" />}
                </ListItemButton>
              )

              return item.inProgress ? (
                <Tooltip title="Функция в разработке" key={item.text} placement="right">
                  <span>{button}</span>
                </Tooltip>
              ) : (
                button
              )
            })}
          </List>
        </Box>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          p: { xs: 2, md: 3.5 },
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 1360 }}>
          <Toolbar sx={{ minHeight: 72 }} />
          <Outlet />
          <WebSocketNotifier />
        </Box>
      </Box>
    </Box>
  )
}

export default Layout