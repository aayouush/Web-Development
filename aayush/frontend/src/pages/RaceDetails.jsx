import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
  Alert,
  Paper
} from '@mui/material';
import {
  LocationOn,
  Schedule,
  AttachMoney,
  EventSeat,
  Speed,
  Flag,
  LocalActivity
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';

const MotionBox = motion(Box);
const MotionCard = motion(Card);

const RaceDetails = () => {
  const { id } = useParams();
  const [race, setRace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRaceDetails = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/races/${id}`);
        setRace(response.data);
      } catch (err) {
        setError('Failed to fetch race details. Please try again later.');
        console.error('Fetch race details error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRaceDetails();
  }, [id]);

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

  const raceSchedule = race ? [
    { event: 'Practice 1', date: race.practiceDate },
    { event: 'Practice 2', date: race.practiceDate },
    { event: 'Qualifying', date: race.qualifyingDate },
    { event: 'Race Day', date: race.raceDate }
  ].filter(item => item.date) : [];

  const ticketCategories = race?.tickets ? 
    race.tickets.reduce((acc, ticket) => {
      if (!acc[ticket.category]) {
        acc[ticket.category] = {
          category: ticket.category,
          minPrice: ticket.price,
          maxPrice: ticket.price
        };
      } else {
        acc[ticket.category].minPrice = Math.min(acc[ticket.category].minPrice, ticket.price);
        acc[ticket.category].maxPrice = Math.max(acc[ticket.category].maxPrice, ticket.price);
      }
      return acc;
    }, {}) : {};

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Alert severity="error" sx={{ mb: 4 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  if (!race) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Alert severity="warning">
          Race not found.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <MotionBox
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Hero Section */}
        <Box
          sx={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${race.image || '/api/placeholder/1200/400'})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: 2,
            color: 'white',
            p: 4,
            mb: 4,
            minHeight: 400,
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mr: 2 }}>
                {race.name}
              </Typography>
              <Chip
                label={race.status}
                color={getStatusColor(race.status)}
                sx={{ textTransform: 'capitalize' }}
              />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <LocationOn sx={{ mr: 1 }} />
              <Typography variant="h6">
                {race.location}, {race.country}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Schedule sx={{ mr: 1 }} />
              <Typography variant="h6">
                {format(new Date(race.date), 'EEEE, MMMM dd, yyyy')}
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ maxWidth: 600, mb: 3 }}>
              {race.description}
            </Typography>
            {race.status === 'upcoming' && (
              <Button
                variant="contained"
                size="large"
                component={Link}
                to={`/booking/${race.id}`}
                sx={{ px: 4, py: 1.5 }}
              >
                Book Tickets Now
              </Button>
            )}
          </Box>
        </Box>

        <Grid container spacing={4}>
          {/* Race Information */}
          <Grid item xs={12} md={8}>
            <MotionCard
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              sx={{ mb: 4 }}
            >
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                  Race Information
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Flag sx={{ mr: 2, color: 'primary.main' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Circuit
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                          {race.circuit}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Speed sx={{ mr: 2, color: 'primary.main' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Season
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                          {race.season} F1 Championship
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <EventSeat sx={{ mr: 2, color: 'primary.main' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Total Seats
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                          {race.totalSeats?.toLocaleString()}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <LocalActivity sx={{ mr: 2, color: 'primary.main' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Available Seats
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                          {race.availableSeats?.toLocaleString()}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </MotionCard>

            {/* Race Schedule */}
            {raceSchedule.length > 0 && (
              <MotionCard
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <CardContent>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                    Race Weekend Schedule
                  </Typography>
                  
                  <List>
                    {raceSchedule.map((item, index) => (
                      <ListItem key={index} sx={{ px: 0 }}>
                        <ListItemIcon>
                          <Schedule color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={item.event}
                          secondary={format(new Date(item.date), 'EEEE, MMMM dd, yyyy - HH:mm')}
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </MotionCard>
            )}
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            {/* Ticket Pricing */}
            <MotionCard
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              sx={{ mb: 4 }}
            >
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                  Ticket Categories
                </Typography>
                
                {Object.values(ticketCategories).map((category, index) => (
                  <Paper
                    key={category.category}
                    elevation={1}
                    sx={{ p: 2, mb: 2, bgcolor: 'grey.50' }}
                  >
                    <Typography variant="h6" sx={{ textTransform: 'capitalize', mb: 1 }}>
                      {category.category}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <AttachMoney sx={{ color: 'primary.main', mr: 1 }} />
                      <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                        ${category.minPrice}
                        {category.minPrice !== category.maxPrice && ` - $${category.maxPrice}`}
                      </Typography>
                    </Box>
                  </Paper>
                ))}
                
                {race.status === 'upcoming' && (
                  <>
                    <Divider sx={{ my: 3 }} />
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      component={Link}
                      to={`/booking/${race.id}`}
                      sx={{ py: 1.5 }}
                    >
                      Select Seats & Book
                    </Button>
                  </>
                )}
              </CardContent>
            </MotionCard>

            {/* Quick Facts */}
            <MotionCard
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
                  Quick Facts
                </Typography>
                
                <List dense>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemText
                      primary="Event Type"
                      secondary="Formula 1 Grand Prix"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemText
                      primary="Duration"
                      secondary="3-4 Days (Practice, Qualifying, Race)"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemText
                      primary="Language"
                      secondary="International (English commentary available)"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemText
                      primary="Age Restriction"
                      secondary="All ages welcome"
                    />
                  </ListItem>
                </List>
              </CardContent>
            </MotionCard>
          </Grid>
        </Grid>
      </MotionBox>
    </Container>
  );
};

export default RaceDetails;
