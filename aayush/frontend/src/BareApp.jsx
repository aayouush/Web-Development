import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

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
      <h1>Test F1 Homepage</h1>
      <p>If you see this, React is working!</p>
      <p>Current time: {new Date().toLocaleString()}</p>
    </div>
  );
};

function BareApp() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<TestHome />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default BareApp;
