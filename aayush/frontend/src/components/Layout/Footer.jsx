import {
  Box,
  Container,
  Typography,
  Grid,
  Link,
  IconButton,
  Divider
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  YouTube,
  Email,
  Phone,
  LocationOn
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'secondary.main',
        color: 'white',
        py: { xs: 3, sm: 4 },
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 3, sm: 4 }}>
          <Grid item xs={12} md={4}>
            <Typography 
              variant="h6" 
              gutterBottom 
              sx={{ 
                fontWeight: 'bold',
                textAlign: { xs: 'center', md: 'left' },
                fontSize: { xs: '1.125rem', sm: '1.25rem' }
              }}
            >
              🏎️ F1 Booking
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                mb: 2, 
                color: 'grey.300',
                textAlign: { xs: 'center', md: 'left' },
                fontSize: { xs: '0.85rem', sm: '0.875rem' },
                lineHeight: 1.5
              }}
            >
              Your ultimate destination for Formula 1 race tickets. Experience the thrill 
              of F1 racing with premium seating and exclusive access.
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              gap: 1, 
              justifyContent: { xs: 'center', md: 'flex-start' },
              flexWrap: 'wrap'
            }}>
              <IconButton
                href="https://facebook.com"
                target="_blank"
                rel="noopener"
                sx={{ 
                  color: 'white', 
                  '&:hover': { color: 'primary.main' },
                  p: { xs: 1, sm: 1.5 }
                }}
              >
                <Facebook sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }} />
              </IconButton>
              <IconButton
                href="https://twitter.com"
                target="_blank"
                rel="noopener"
                sx={{ 
                  color: 'white', 
                  '&:hover': { color: 'primary.main' },
                  p: { xs: 1, sm: 1.5 }
                }}
              >
                <Twitter sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }} />
              </IconButton>
              <IconButton
                href="https://instagram.com"
                target="_blank"
                rel="noopener"
                sx={{ 
                  color: 'white', 
                  '&:hover': { color: 'primary.main' },
                  p: { xs: 1, sm: 1.5 }
                }}
              >
                <Instagram sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }} />
              </IconButton>
              <IconButton
                href="https://youtube.com"
                target="_blank"
                rel="noopener"
                sx={{ 
                  color: 'white', 
                  '&:hover': { color: 'primary.main' },
                  p: { xs: 1, sm: 1.5 }
                }}
              >
                <YouTube sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }} />
              </IconButton>
            </Box>
          </Grid>

          <Grid item xs={12} sm={4} md={2}>
            <Typography 
              variant="h6" 
              gutterBottom 
              sx={{ 
                fontWeight: 'bold', 
                textAlign: { xs: 'center', md: 'left' },
                fontSize: { xs: '1rem', sm: '1.125rem' }
              }}
            >
              Quick Links
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: { xs: 0.5, sm: 1 },
              alignItems: { xs: 'center', md: 'flex-start' }
            }}>
              <Link 
                href="/" 
                color="inherit" 
                underline="hover"
                sx={{ 
                  fontSize: { xs: '0.85rem', sm: '0.875rem' },
                  py: 0.5
                }}
              >
                Home
              </Link>
              <Link 
                href="/races" 
                color="inherit" 
                underline="hover"
                sx={{ 
                  fontSize: { xs: '0.85rem', sm: '0.875rem' },
                  py: 0.5
                }}
              >
                Race Calendar
              </Link>
              <Link 
                href="/dashboard" 
                color="inherit" 
                underline="hover"
                sx={{ 
                  fontSize: { xs: '0.85rem', sm: '0.875rem' },
                  py: 0.5
                }}
              >
                My Bookings
              </Link>
              <Link 
                href="#" 
                color="inherit" 
                underline="hover"
                sx={{ 
                  fontSize: { xs: '0.85rem', sm: '0.875rem' },
                  py: 0.5
                }}
              >
                Help & Support
              </Link>
            </Box>
          </Grid>

          <Grid item xs={12} sm={4} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', textAlign: { xs: 'center', md: 'left' } }}>
              Support
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 1,
              alignItems: { xs: 'center', md: 'flex-start' }
            }}>
              <Link href="#" color="inherit" underline="hover">
                FAQ
              </Link>
              <Link href="#" color="inherit" underline="hover">
                Terms & Conditions
              </Link>
              <Link href="#" color="inherit" underline="hover">
                Privacy Policy
              </Link>
              <Link href="#" color="inherit" underline="hover">
                Refund Policy
              </Link>
            </Box>
          </Grid>

          <Grid item xs={12} sm={4} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', textAlign: { xs: 'center', md: 'left' } }}>
              Contact Info
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 1,
              alignItems: { xs: 'center', md: 'flex-start' }
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email fontSize="small" />
                <Typography variant="body2">
                  support@f1booking.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone fontSize="small" />
                <Typography variant="body2">
                  +1 (555) 123-4567
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOn fontSize="small" />
                <Typography variant="body2">
                  Monaco, Monte Carlo
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: 'grey.600' }} />

        <Box
          sx={{
            display: 'flex',
            justifyContent: { xs: 'center', md: 'space-between' },
            alignItems: 'center',
            flexDirection: { xs: 'column', md: 'row' },
            gap: { xs: 2, md: 0 },
            textAlign: { xs: 'center', md: 'left' }
          }}
        >
          <Typography variant="body2" color="grey.400">
            © 2024 F1 Booking. All rights reserved.
          </Typography>
          <Typography variant="body2" color="grey.400">
            Made with ❤️ for F1 fans worldwide
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
