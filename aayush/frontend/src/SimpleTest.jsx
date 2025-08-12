import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const SimpleTest = () => {
  return (
    <Container>
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h1" color="primary">
          🏎️ F1 Booking Test
        </Typography>
        <Typography variant="h6" sx={{ mt: 2 }}>
          If you see this, React is working!
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          Date: {new Date().toLocaleDateString()}
        </Typography>
      </Box>
    </Container>
  );
};

export default SimpleTest;
