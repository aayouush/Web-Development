import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import RaceCalendar from './pages/RaceCalendar';
import RaceDetails from './pages/RaceDetails';
import TicketBooking from './pages/TicketBooking';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/Admin/AdminPanel';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';
import './responsive.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#e10600', // F1 Red
      dark: '#c40500',
      light: '#ff4444'
    },
    secondary: {
      main: '#15151e', // F1 Dark
      light: '#2a2a3a'
    },
    background: {
      default: '#f8f9fa'
    }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '1.75rem',
      '@media (min-width:480px)': {
        fontSize: '2rem',
      },
      '@media (min-width:600px)': {
        fontSize: '2.5rem',
      },
      '@media (min-width:960px)': {
        fontSize: '3rem',
      },
      '@media (min-width:1280px)': {
        fontSize: '3.5rem',
      },
    },
    h2: {
      fontWeight: 600,
      fontSize: '1.5rem',
      '@media (min-width:480px)': {
        fontSize: '1.75rem',
      },
      '@media (min-width:600px)': {
        fontSize: '2rem',
      },
      '@media (min-width:960px)': {
        fontSize: '2.25rem',
      },
      '@media (min-width:1280px)': {
        fontSize: '2.5rem',
      },
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.25rem',
      '@media (min-width:480px)': {
        fontSize: '1.5rem',
      },
      '@media (min-width:600px)': {
        fontSize: '1.75rem',
      },
      '@media (min-width:960px)': {
        fontSize: '2rem',
      },
    },
    h4: {
      fontSize: '1.125rem',
      '@media (min-width:480px)': {
        fontSize: '1.25rem',
      },
      '@media (min-width:600px)': {
        fontSize: '1.5rem',
      },
      '@media (min-width:960px)': {
        fontSize: '1.75rem',
      },
      '@media (min-width:1280px)': {
        fontSize: '2rem',
      },
    },
    h5: {
      fontSize: '1rem',
      '@media (min-width:480px)': {
        fontSize: '1.125rem',
      },
      '@media (min-width:600px)': {
        fontSize: '1.25rem',
      },
      '@media (min-width:960px)': {
        fontSize: '1.5rem',
      },
    },
    h6: {
      fontSize: '0.875rem',
      '@media (min-width:480px)': {
        fontSize: '1rem',
      },
      '@media (min-width:600px)': {
        fontSize: '1.125rem',
      },
    },
    body1: {
      fontSize: '0.875rem',
      '@media (min-width:600px)': {
        fontSize: '1rem',
      },
    },
    body2: {
      fontSize: '0.75rem',
      '@media (min-width:600px)': {
        fontSize: '0.875rem',
      },
    }
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
          padding: '8px 16px',
          '@media (min-width:600px)': {
            padding: '10px 20px',
          },
          '@media (min-width:960px)': {
            padding: '12px 24px',
          },
        },
        small: {
          padding: '6px 12px',
          fontSize: '0.75rem',
          '@media (min-width:600px)': {
            padding: '8px 16px',
            fontSize: '0.875rem',
          },
        },
        large: {
          padding: '12px 24px',
          fontSize: '1rem',
          '@media (min-width:600px)': {
            padding: '16px 32px',
            fontSize: '1.125rem',
          },
        }
      }
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: '8px',
          paddingRight: '8px',
          '@media (min-width:480px)': {
            paddingLeft: '12px',
            paddingRight: '12px',
          },
          '@media (min-width:600px)': {
            paddingLeft: '16px',
            paddingRight: '16px',
          },
          '@media (min-width:960px)': {
            paddingLeft: '24px',
            paddingRight: '24px',
          },
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          '@media (min-width:600px)': {
            borderRadius: 12,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          },
        }
      }
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '12px',
          '@media (min-width:600px)': {
            padding: '16px',
          },
          '@media (min-width:960px)': {
            padding: '20px',
          },
          '&:last-child': {
            paddingBottom: '12px',
            '@media (min-width:600px)': {
              paddingBottom: '16px',
            },
            '@media (min-width:960px)': {
              paddingBottom: '20px',
            },
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          '@media (min-width:600px)': {
            borderRadius: 12,
          },
        }
      }
    },
    MuiGrid: {
      styleOverrides: {
        container: {
          margin: 0,
          width: '100%',
        }
      }
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          overflowX: 'auto',
          borderRadius: 8,
          '@media (min-width:600px)': {
            borderRadius: 12,
          },
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          margin: '8px',
          maxWidth: 'calc(100% - 16px)',
          '@media (min-width:600px)': {
            margin: '32px',
            maxWidth: 'calc(100% - 64px)',
          },
        }
      }
    }
  }
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AuthProvider>
          <NotificationProvider>
            <div className="App">
              <Header />
              <main style={{ 
                minHeight: 'calc(100vh - 140px)',
                paddingTop: '16px',
                paddingBottom: '16px'
              }}>          <Routes>
            {/* Redirect root to /race */}
            <Route path="/" element={<Navigate to="/race" replace />} />
            {/* Serve Home at /race */}
            <Route path="/race" element={<Home />} />
            <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/races" element={<RaceCalendar />} />
                  <Route path="/race/:id" element={<RaceDetails />} />
                  <Route 
                    path="/booking/:raceId" 
                    element={
                      <ProtectedRoute>
                        <TicketBooking />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/dashboard" 
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/admin/*" 
                    element={
                      <ProtectedRoute adminOnly>
                        <AdminPanel />
                      </ProtectedRoute>
                    } 
                  />
                  {/* Catch-all: redirect unknown paths to /race */}
                  <Route path="*" element={<Navigate to="/race" replace />} />
                </Routes>
              </main>
              <Footer />
              <Toaster 
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: '#363636',
                    color: '#fff',
                  }
                }}
              />
            </div>
          </NotificationProvider>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
