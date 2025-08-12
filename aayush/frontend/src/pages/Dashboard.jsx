import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Chip,
  Tabs,
  Tab,
  Paper
} from '@mui/material';
import {
  Person,
  Event,
  Payment,
  Notifications,
  Edit
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { format } from 'date-fns';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get('/bookings/my-bookings');
        setBookings(response.data);
      } catch (error) {
        console.error('Failed to fetch bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, sm: 6, md: 8 } }}>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Typography
          variant="h3"
          sx={{ 
            fontWeight: 'bold', 
            mb: { xs: 4, sm: 6 }, 
            color: 'secondary.main',
            fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
            textAlign: { xs: 'center', sm: 'left' }
          }}
        >
          Welcome back, {user?.firstName}!
        </Typography>

        <Grid container spacing={4}>
          {/* Profile Card */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: 'fit-content' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    bgcolor: 'primary.main',
                    fontSize: '2rem',
                    mx: 'auto',
                    mb: 2
                  }}
                >
                  {user?.firstName?.charAt(0)}
                </Avatar>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {user?.firstName} {user?.lastName}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {user?.email}
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<Edit />}
                  sx={{ mb: 2 }}
                >
                  Edit Profile
                </Button>
                <Typography variant="body2" color="text.secondary">
                  Member since {format(new Date(user?.createdAt || Date.now()), 'MMM yyyy')}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ width: '100%' }}>
              <Tabs value={activeTab} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tab label="My Bookings" icon={<Event />} />
                <Tab label="Payments" icon={<Payment />} />
                <Tab label="Notifications" icon={<Notifications />} />
              </Tabs>

              {/* My Bookings Tab */}
              {activeTab === 0 && (
                <Box sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                    My Bookings
                  </Typography>
                  
                  {bookings.length === 0 ? (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                      <Event sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
                      <Typography variant="h6" color="text.secondary">
                        No bookings yet
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Book your first F1 race ticket to see it here
                      </Typography>
                      <Button variant="contained" href="/races">
                        Browse Races
                      </Button>
                    </Box>
                  ) : (
                    <List>
                      {bookings.map((booking) => (
                        <ListItem key={booking.id} sx={{ px: 0, py: 2 }}>
                          <ListItemAvatar>
                            <Avatar sx={{ bgcolor: 'primary.main' }}>
                              <Event />
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                  {booking.race?.name}
                                </Typography>
                                <Chip
                                  label={booking.status}
                                  color={getStatusColor(booking.status)}
                                  size="small"
                                />
                              </Box>
                            }
                            secondary={
                              <Box>
                                <Typography variant="body2" color="text.secondary">
                                  Booking: {booking.bookingNumber}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  Seat: {booking.ticket?.section}-{booking.ticket?.row}-{booking.ticket?.seatNumber}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  Amount: ${booking.totalAmount}
                                </Typography>
                              </Box>
                            }
                          />
                        </ListItem>
                      ))}
                    </List>
                  )}
                </Box>
              )}

              {/* Payments Tab */}
              {activeTab === 1 && (
                <Box sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                    Payment History
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Payment history will be displayed here.
                  </Typography>
                </Box>
              )}

              {/* Notifications Tab */}
              {activeTab === 2 && (
                <Box sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
                    Notifications
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Your notifications will appear here.
                  </Typography>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </motion.div>
    </Container>
  );
};

export default Dashboard;
