import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Chip,
  TextField,
  MenuItem,
  InputAdornment,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  Search,
  LocationOn,
  Schedule,
  AttachMoney
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';

const MotionCard = motion(Card);

const RaceCalendar = () => {
  const [races, setRaces] = useState([]);
  const [filteredRaces, setFilteredRaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    season: new Date().getFullYear()
  });

  useEffect(() => {
    const fetchRaces = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/races', {
          params: {
            season: filters.season,
            status: filters.status === 'all' ? undefined : filters.status
          }
        });
        setRaces(response.data);
        setFilteredRaces(response.data);
      } catch (err) {
        setError('Failed to fetch races. Please try again later.');
        console.error('Fetch races error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRaces();
  }, [filters.season, filters.status]);

  useEffect(() => {
    // Filter races based on search term
    const filtered = races.filter(race =>
      race.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      race.location.toLowerCase().includes(filters.search.toLowerCase()) ||
      race.country.toLowerCase().includes(filters.search.toLowerCase())
    );
    setFilteredRaces(filtered);
  }, [races, filters.search]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming':
        return 'primary';
      case 'ongoing':
        return 'warning';
      case 'completed':
        return 'success';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'upcoming':
        return 'Upcoming';
      case 'ongoing':
        return 'Live';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, sm: 6, md: 8 } }}>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Typography
          variant="h3"
          align="center"
          sx={{ 
            fontWeight: 'bold', 
            mb: { xs: 1, sm: 2 }, 
            color: 'secondary.main',
            fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
            px: { xs: 2, sm: 0 }
          }}
        >
          F1 Race Calendar
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
          sx={{ 
            mb: { xs: 4, sm: 6 },
            fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' },
            px: { xs: 2, sm: 0 }
          }}
        >
          Book your tickets for the most exciting Formula 1 races around the world
        </Typography>

        {/* Filters */}
        <Box sx={{ mb: { xs: 3, sm: 4 } }}>
          <Grid container spacing={{ xs: 2, sm: 3 }} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search races, locations..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  )
                }}
                size={window.innerWidth < 600 ? "small" : "medium"}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                select
                label="Status"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                size={window.innerWidth < 600 ? "small" : "medium"}
              >
                <MenuItem value="all">All Races</MenuItem>
                <MenuItem value="upcoming">Upcoming</MenuItem>
                <MenuItem value="ongoing">Live</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                select
                label="Season"
                value={filters.season}
                onChange={(e) => handleFilterChange('season', e.target.value)}
                size={window.innerWidth < 600 ? "small" : "medium"}
              >
                <MenuItem value={2025}>2025</MenuItem>
                <MenuItem value={2024}>2024</MenuItem>
                <MenuItem value={2023}>2023</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 4 }}>
            {error}
          </Alert>
        )}

        {/* Race Cards */}
        {filteredRaces.length === 0 && !loading ? (
          <Box sx={{ textAlign: 'center', py: { xs: 6, sm: 8 } }}>
            <Typography 
              variant="h5" 
              color="text.secondary"
              sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }}
            >
              No races found
            </Typography>
            <Typography 
              variant="body1" 
              color="text.secondary" 
              sx={{ 
                mt: 1,
                fontSize: { xs: '0.9rem', sm: '1rem' },
                px: { xs: 2, sm: 0 }
              }}
            >
              Try adjusting your search criteria or check back later for updates.
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={{ xs: 3, sm: 4 }}>
            {filteredRaces.map((race, index) => (
              <Grid item xs={12} sm={6} lg={4} key={race.id}>
                <MotionCard
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="race-card-hover"
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                      transition: 'all 0.3s ease'
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    height={{ xs: 180, sm: 200 }}
                    image={race.image || `/api/placeholder/400/200?text=${encodeURIComponent(race.name)}`}
                    alt={race.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent sx={{ flex: 1, p: { xs: 2, sm: 3 } }}>
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'flex-start', 
                      mb: { xs: 1.5, sm: 2 },
                      flexDirection: { xs: 'column', sm: 'row' },
                      gap: { xs: 1, sm: 0 }
                    }}>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 'bold', 
                          flex: 1,
                          fontSize: { xs: '1rem', sm: '1.125rem' },
                          lineHeight: 1.3
                        }}
                      >
                        {race.name}
                      </Typography>
                      <Chip
                        label={getStatusText(race.status)}
                        color={getStatusColor(race.status)}
                        size="small"
                        sx={{ 
                          ml: { xs: 0, sm: 1 },
                          alignSelf: { xs: 'flex-start', sm: 'auto' },
                          fontSize: { xs: '0.7rem', sm: '0.75rem' }
                        }}
                      />
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <LocationOn sx={{ 
                        mr: 1, 
                        color: 'text.secondary', 
                        fontSize: { xs: 18, sm: 20 }
                      }} />
                      <Typography 
                        variant="body2" 
                        color="text.secondary"
                        sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' } }}
                      >
                        {race.location}, {race.country}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Schedule sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                      <Typography variant="body2" color="text.secondary">
                        {format(new Date(race.date), 'EEEE, MMM dd, yyyy')}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <AttachMoney sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                      <Typography variant="body2" color="text.secondary">
                        Starting from ${race.basePrice}
                      </Typography>
                    </Box>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      Circuit: {race.circuit}
                    </Typography>

                    {race.description && (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical'
                        }}
                      >
                        {race.description}
                      </Typography>
                    )}
                  </CardContent>

                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      component={Link}
                      to={`/race/${race.id}`}
                      disabled={race.status === 'cancelled' || race.status === 'completed'}
                    >
                      {race.status === 'cancelled' ? 'Cancelled' : 
                       race.status === 'completed' ? 'Race Completed' : 'View Details & Book'}
                    </Button>
                  </CardActions>
                </MotionCard>
              </Grid>
            ))}
          </Grid>
        )}
      </motion.div>
    </Container>
  );
};

export default RaceCalendar;
