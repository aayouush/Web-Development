import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';

const theme = createTheme({
  palette: {
    primary: {
      main: '#e10600', // F1 Red
    },
    secondary: {
      main: '#15151e', // F1 Dark
    }
  }
});

const TestHome = () => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Test F1 Homepage with Layout</h1>
      <p>If you see this, Header and Footer are working!</p>
    </div>
  );
};

function AppWithLayout() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <NotificationProvider>
          <Router>
            <Header />
            <main style={{ minHeight: '80vh' }}>
              <Routes>
                <Route path="/" element={<TestHome />} />
              </Routes>
            </main>
            <Footer />
          </Router>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default AppWithLayout;
