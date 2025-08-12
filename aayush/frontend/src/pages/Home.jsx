import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Chip,
  Avatar,
  CircularProgress
} from '@mui/material';
import {
  LocationOn,
  Speed,
  EmojiEvents,
  Person,
  Schedule
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import axios from 'axios';
// import RaceCard from '../components/RaceCard';
import './Home.css';

const Home = () => {
  const [upcomingRaces, setUpcomingRaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUpcomingRaces = async () => {
      try {
        const response = await axios.get('/races/upcoming/list');
        setUpcomingRaces(response.data.slice(0, 3));
      } catch (error) {
        console.error('Failed to fetch upcoming races:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUpcomingRaces();
  }, []);

  const formatDate = useCallback((dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  }, []);

  const features = useMemo(() => [
    {
      icon: <Speed />,
      title: 'Fast Booking',
      description: 'Quick and easy ticket booking process with instant confirmation'
    },
    {
      icon: <LocationOn />,
      title: 'Best Seats',
      description: 'Premium seating options with interactive seat selection'
    },
    {
      icon: <EmojiEvents />,
      title: 'VIP Experience',
      description: 'Exclusive access to VIP areas and premium hospitality'
    },
    {
      icon: <Person />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all your needs'
    }
  ], []);

  const testimonials = useMemo(() => [
    {
      name: 'Alex Johnson',
      comment: 'Amazing experience! The booking process was smooth and the seats were perfect.',
      rating: 5
    },
    {
      name: 'Sarah Williams',
      comment: 'Best F1 ticket booking platform. Highly recommended!',
      rating: 5
    },
    {
      name: 'Mike Chen',
      comment: 'Great customer service and premium seating options.',
      rating: 5
    }
  ], []);

  if (loading) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading F1 races...
        </Typography>
      </Container>
    );
  }

  return (
    <Box>
      {/* Hero Section */}
      <Box
        className="hero-section"
        sx={{
          py: { xs: 6, sm: 8, md: 10 },
          minHeight: { xs: '70vh', sm: '80vh', md: '90vh' }
        }}
      >
        <Container maxWidth="lg" sx={{ width: '100%' }}>
          <Box>
            <Typography
              variant="h1"
              className="hero-title"
              sx={{
                fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3.5rem', lg: '4rem' },
                fontWeight: 'bold',
                mb: { xs: 2, sm: 3 },
                lineHeight: 1.2,
                px: { xs: 1, sm: 2 }
              }}
            >
              Experience F1 Like Never Before
            </Typography>
            <Typography
              variant="h5"
              className="hero-subtitle"
              sx={{
                mb: { xs: 3, sm: 4, md: 5 },
                color: 'rgba(255,255,255,0.9)',
                maxWidth: { xs: '100%', sm: '80%', md: '600px' },
                mx: 'auto',
                fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' },
                px: { xs: 2, sm: 3, md: 0 },
                lineHeight: 1.4
              }}
            >
              Book premium Formula 1 race tickets with the best seats and exclusive access
            </Typography>
            
            <Box sx={{ 
              display: 'flex', 
              gap: { xs: 2, sm: 3 }, 
              justifyContent: 'center',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              px: { xs: 2, sm: 0 }
            }}>
              <Button
                variant="contained"
                size="large"
                component={Link}
                to="/races"
                className="hero-button"
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  px: { xs: 3, sm: 4 },
                  py: { xs: 1, sm: 1.5 },
                  fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                  fontWeight: 'bold',
                  minWidth: { xs: '200px', sm: 'auto' },
                  '&:hover': {
                    bgcolor: 'grey.100'
                  }
                }}
              >
                Book Tickets Now
              </Button>
              
              <Button
                variant="outlined"
                size="large"
                component={Link}
                to="/races"
                className="hero-button"
                sx={{
                  borderColor: 'white',
                  color: 'white',
                  px: { xs: 3, sm: 4 },
                  py: { xs: 1, sm: 1.5 },
                  fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                  fontWeight: 'bold',
                  minWidth: { xs: '200px', sm: 'auto' },
                  '&:hover': {
                    borderColor: 'white',
                    bgcolor: 'rgba(255,255,255,0.1)'
                  }
                }}
              >
                <Speed sx={{ mr: 1, fontSize: { xs: '1.1rem', sm: '1.25rem' } }} />
                Learn More
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Upcoming Races Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, sm: 8 } }}>
        <Box>
          <Typography
            variant="h2"
            align="center"
            sx={{ 
              mb: { xs: 4, sm: 6 }, 
              fontWeight: 'bold', 
              color: 'secondary.main',
              px: { xs: 2, sm: 0 },
              fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' }
            }}
          >
            Upcoming Races
          </Typography>
          
          <Grid container spacing={{ xs: 3, sm: 4 }}>
            {upcomingRaces && upcomingRaces.length > 0 ? (
              upcomingRaces.map((race) => (
                <Grid item xs={12} sm={6} md={4} key={race.id}>
                  <Card
                    className="race-card-hover"
                    sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={race.image || '/api/placeholder/400/200'}
                      alt={race.name}
                      loading="lazy"
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                        {race.name}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {race.location}, {race.country}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Schedule sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {race.date && formatDate(race.date)}
                        </Typography>
                      </Box>
                      <Chip
                        label={`From $${race.basePrice}`}
                        color="primary"
                        sx={{ fontWeight: 'bold' }}
                      />
                    </CardContent>
                    <CardActions>
                      <Button
                        fullWidth
                        variant="contained"
                        component={Link}
                        to={`/race/${race.id}`}
                      >
                        View Details
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ textAlign: 'center', py: 4 }}>
                  No upcoming races found.
                </Typography>
              </Grid>
            )}
          </Grid>
          
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              to="/races"
            >
              View All Races
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Features Section */}
      <Box className="features-section" sx={{ py: { xs: 6, sm: 8 } }}>
        <Container maxWidth="lg">
          <Box>
            <Typography
              variant="h2"
              align="center"
              sx={{ 
                mb: { xs: 4, sm: 6 }, 
                fontWeight: 'bold', 
                color: 'secondary.main',
                px: { xs: 2, sm: 0 },
                fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' }
              }}
            >
              Why Choose F1 Booking?
            </Typography>
            
            <Grid container spacing={{ xs: 3, sm: 4 }}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} lg={3} key={index}>
                  <Box
                    sx={{ textAlign: 'center', px: { xs: 2, sm: 1 } }}
                  >
                    <Avatar
                      className="feature-avatar"
                      sx={{
                        bgcolor: 'primary.main',
                        width: { xs: 60, sm: 70, md: 80 },
                        height: { xs: 60, sm: 70, md: 80 },
                        mb: { xs: 1.5, sm: 2 },
                        fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
                      }}
                    >
                      {feature.icon}
                    </Avatar>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        fontWeight: 'bold', 
                        mb: 1,
                        fontSize: { xs: '1rem', sm: '1.25rem' }
                      }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      color="text.secondary"
                      sx={{ 
                        lineHeight: 1.6,
                        fontSize: { xs: '0.875rem', sm: '1rem' }
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>

      {/* Testimonials Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, sm: 8 } }}>
        <Box>
          <Typography
            variant="h2"
            align="center"
            sx={{ 
              mb: { xs: 4, sm: 6 }, 
              fontWeight: 'bold', 
              color: 'secondary.main',
              px: { xs: 2, sm: 0 },
              fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' }
            }}
          >
            What Our Customers Say
          </Typography>
          
          <Grid container spacing={{ xs: 3, sm: 4 }}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  sx={{ height: '100%' }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', mb: 2 }}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Typography key={i} className="testimonial-stars">
                          ⭐
                        </Typography>
                      ))}
                    </Box>
                    <Typography variant="body1" sx={{ mb: 2, fontStyle: 'italic' }}>
                      "{testimonial.comment}"
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                      - {testimonial.name}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      {/* CTA Section */}
      <Box className="cta-section" sx={{ py: 8 }}>
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
            Ready to Experience F1?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, color: 'grey.300' }}>
            Join thousands of F1 fans who trust us for their racing experience.
            Book your tickets now and be part of the action!
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/register"
            sx={{
              bgcolor: 'primary.main',
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 'bold'
            }}
          >
            Get Started Today
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
