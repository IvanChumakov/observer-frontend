import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { alpha, createTheme, CssBaseline, ThemeProvider } from '@mui/material'
import App from './App'
import './index.css'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#7c8cff',
      light: '#a8b2ff',
      dark: '#5d6ef0',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#36cfc9',
      light: '#6ee7e2',
      dark: '#1fa7a2',
      contrastText: '#081018'
    },
    error: {
      main: '#ff6b81'
    },
    warning: {
      main: '#ffb454'
    },
    success: {
      main: '#52d273'
    },
    background: {
      default: '#0b1020',
      paper: '#121a2d'
    },
    text: {
      primary: '#eef2ff',
      secondary: '#9aa4c7'
    },
    divider: 'rgba(154, 164, 199, 0.14)'
  },
  shape: {
    borderRadius: 0
  },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h3: {
      fontWeight: 700,
      letterSpacing: '-0.03em'
    },
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em'
    },
    h5: {
      fontWeight: 650
    },
    h6: {
      fontWeight: 650
    },
    button: {
      fontWeight: 600,
      textTransform: 'none'
    }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            'radial-gradient(circle at top left, rgba(124, 140, 255, 0.16), transparent 28%), radial-gradient(circle at top right, rgba(54, 207, 201, 0.12), transparent 26%), linear-gradient(180deg, #0b1020 0%, #0a0f1a 100%)',
          backgroundAttachment: 'fixed'
        },
        '#root': {
          minHeight: '100vh'
        },
        '::selection': {
          backgroundColor: 'rgba(124, 140, 255, 0.35)'
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: alpha('#121a2d', 0.78),
          backdropFilter: 'blur(14px)',
          borderBottom: `1px solid ${alpha('#9aa4c7', 0.12)}`,
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.24)'
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
          backgroundColor: alpha('#10182b', 0.92),
          borderRight: `1px solid ${alpha('#9aa4c7', 0.1)}`
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${alpha('#9aa4c7', 0.1)}`,
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.22)'
        }
      }
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true
      },
      styleOverrides: {
        root: {
          borderRadius: 0,
          paddingInline: 18,
          paddingBlock: 10
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #7c8cff 0%, #5d6ef0 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #8897ff 0%, #6878f3 100%)'
          }
        },
        outlined: {
          borderColor: alpha('#9aa4c7', 0.18)
        }
      }
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: 0
        }
      }
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: alpha('#7c8cff', 0.08)
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: `1px solid ${alpha('#9aa4c7', 0.1)}`
        },
        head: {
          color: '#c9d2f0',
          fontWeight: 700,
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          letterSpacing: '0.06em'
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
          backgroundColor: '#121a2d'
        }
      }
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined'
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundColor: alpha('#ffffff', 0.02),
          '& fieldset': {
            borderColor: alpha('#9aa4c7', 0.16)
          },
          '&:hover fieldset': {
            borderColor: alpha('#a8b2ff', 0.4)
          }
        }
      }
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          borderRadius: 0
        }
      }
    }
  }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
)
