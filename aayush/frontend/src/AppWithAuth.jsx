import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './context/AuthContext';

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
      <h1>Test F1 Homepage with Auth Context</h1>
      <p>If you see this, Auth Context is working!</p>
    </div>
  );
};

function AppWithAuth() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<TestHome />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default AppWithAuth;
