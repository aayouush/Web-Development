import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Alert,
  CircularProgress,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton
} from '@mui/material';
import {
  EventSeat,
  CheckCircle,
  Cancel,
  Delete as DeleteIcon,
  Payment as PaymentIcon,
  Receipt as ReceiptIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import axios from 'axios';

const TicketBooking = () => {
  const { raceId } = useParams();
  const { isAuthenticated, user } = useAuth();
  const { showNotification } = useNotifications();
  const navigate = useNavigate();
  
  // State management
  const [race, setRace] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [selectedTickets, setSelectedTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const [seatMap, setSeatMap] = useState({});
  const [categoryFilter, setCategoryFilter] = useState('');
  const [sectionFilter, setSectionFilter] = useState('');
  const [reservationTimer, setReservationTimer] = useState(null);
  const [bookingData, setBookingData] = useState({
    specialRequests: '',
    paymentMethod: 'card'
  });
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);

  const steps = ['Select Seats', 'Review Booking', 'Payment', 'Confirmation'];

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/booking/${raceId}` } } });
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch race details
        const raceResponse = await axios.get(`/races/${raceId}`);
        setRace(raceResponse.data);

        // Fetch available tickets
        const ticketsResponse = await axios.get(`/tickets/race/${raceId}`);
        setTickets(ticketsResponse.data);

        // Fetch seat map
        const seatMapResponse = await axios.get(`/tickets/race/${raceId}/seatmap`);
        setSeatMap(seatMapResponse.data);
      } catch (err) {
        setError('Failed to load race information');
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [raceId, isAuthenticated, navigate]);

  // Auto-release reservations after 15 minutes
  useEffect(() => {
    if (reservationTimer) {
      const timer = setTimeout(() => {
        releaseReservations();
        showNotification('Seat reservations expired. Please select seats again.', 'warning');
        setActiveStep(0);
      }, 15 * 60 * 1000); // 15 minutes

      return () => clearTimeout(timer);
    }
  }, [reservationTimer]);

  const selectTicket = async (ticket) => {
    try {
      // Reserve the ticket
      const response = await axios.post(`/tickets/${ticket.id}/reserve`);
      
      const selectedTicket = { ...ticket, reservedUntil: response.data.expiresAt };
      setSelectedTickets(prev => [...prev, selectedTicket]);
      
      // Update ticket status in the list
      setTickets(prev => prev.map(t => 
        t.id === ticket.id ? { ...t, status: 'reserved' } : t
      ));

      // Start reservation timer if this is the first ticket
      if (selectedTickets.length === 0) {
        setReservationTimer(Date.now());
      }

      showNotification('Seat reserved successfully!', 'success');
    } catch (error) {
      showNotification('Failed to reserve seat. Please try again.', 'error');
      console.error('Reservation error:', error);
    }
  };

  const removeTicket = async (ticketId) => {
    try {
      // Release the reservation
      await axios.post(`/tickets/${ticketId}/release`);
      
      // Remove from selected tickets
      setSelectedTickets(prev => prev.filter(t => t.id !== ticketId));
      
      // Update ticket status in the list
      setTickets(prev => prev.map(t => 
        t.id === ticketId ? { ...t, status: 'available' } : t
      ));

      // Clear timer if no tickets selected
      if (selectedTickets.length === 1) {
        setReservationTimer(null);
      }

      showNotification('Seat reservation released', 'info');
    } catch (error) {
      showNotification('Failed to release reservation', 'error');
      console.error('Release error:', error);
    }
  };

  const releaseReservations = async () => {
    try {
      for (const ticket of selectedTickets) {
        await axios.post(`/tickets/${ticket.id}/release`);
      }
      setSelectedTickets([]);
      setReservationTimer(null);
      
      // Refresh tickets
      const ticketsResponse = await axios.get(`/tickets/race/${raceId}`);
      setTickets(ticketsResponse.data);
    } catch (error) {
      console.error('Error releasing reservations:', error);
    }
  };

  const handleNext = () => {
    if (activeStep === 0 && selectedTickets.length === 0) {
      showNotification('Please select at least one seat', 'warning');
      return;
    }
    setActiveStep(prev => prev + 1);
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleBooking = async () => {
    if (selectedTickets.length === 0) {
      showNotification('No seats selected', 'error');
      return;
    }

    try {
      setProcessingPayment(true);
      
      // Create booking for each selected ticket
      const bookingPromises = selectedTickets.map(ticket => 
        axios.post('/bookings', {
          raceId: parseInt(raceId),
          ticketId: ticket.id,
          specialRequests: bookingData.specialRequests
        })
      );

      const bookingResponses = await Promise.all(bookingPromises);
      
      // Process payment for each booking
      const paymentPromises = bookingResponses.map(response => 
        axios.post('/payments', {
          bookingId: response.data.booking.id,
          paymentMethod: bookingData.paymentMethod,
          amount: response.data.booking.totalAmount
        })
      );

      await Promise.all(paymentPromises);

      showNotification('Booking completed successfully!', 'success');
      setActiveStep(3); // Go to confirmation step
      
      // Clear selected tickets
      setSelectedTickets([]);
      setReservationTimer(null);
      
    } catch (error) {
      showNotification('Booking failed. Please try again.', 'error');
      console.error('Booking error:', error);
    } finally {
      setProcessingPayment(false);
      setShowPaymentDialog(false);
    }
  };

  const getTotalAmount = () => {
    return selectedTickets.reduce((total, ticket) => total + parseFloat(ticket.price), 0);
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'general': return 'default';
      case 'grandstand': return 'primary';
      case 'vip': return 'secondary';
      case 'premium': return 'error';
      default: return 'default';
    }
  };

  const getUniqueCategories = () => {
    return [...new Set(tickets.map(ticket => ticket.category))];
  };

  const getUniqueSections = () => {
    return [...new Set(tickets.map(ticket => ticket.section))];
  };

  const filteredTickets = tickets.filter(ticket => {
    if (categoryFilter && ticket.category !== categoryFilter) return false;
    if (sectionFilter && ticket.section !== sectionFilter) return false;
    return ticket.status === 'available';
  });

  const renderSeatSelection = () => (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
        Select Your Seats
      </Typography>
      
      {/* Filters */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              value={categoryFilter}
              label="Category"
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <MenuItem value="">All Categories</MenuItem>
              {getUniqueCategories().map(category => (
                <MenuItem key={category} value={category}>
                  {category.toUpperCase()}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>Section</InputLabel>
            <Select
              value={sectionFilter}
              label="Section"
              onChange={(e) => setSectionFilter(e.target.value)}
            >
              <MenuItem value="">All Sections</MenuItem>
              {getUniqueSections().map(section => (
                <MenuItem key={section} value={section}>
                  Section {section}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      {/* Available Seats */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        Available Seats ({filteredTickets.length})
      </Typography>
      
      <Grid container spacing={2}>
        {filteredTickets.map(ticket => (
          <Grid item xs={12} sm={6} md={4} xl={3} key={ticket.id}>
            <Card 
              sx={{ 
                cursor: 'pointer',
                transition: 'all 0.3s',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 3
                }
              }}
              onClick={() => selectTicket(ticket)}
            >
              <CardContent sx={{ p: { xs: 2, sm: 3 }, flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <EventSeat sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                    Section {ticket.section}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Row {ticket.row}, Seat {ticket.seatNumber}
                </Typography>
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 1, sm: 0 }
                }}>
                  <Chip 
                    label={ticket.category.toUpperCase()} 
                    color={getCategoryColor(ticket.category)}
                    size="small"
                  />
                  <Typography variant="h6" sx={{ 
                    fontWeight: 'bold', 
                    color: 'primary.main',
                    fontSize: { xs: '1.1rem', sm: '1.25rem' }
                  }}>
                    ${ticket.price}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredTickets.length === 0 && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No available seats match your filters. Try adjusting your search criteria.
        </Alert>
      )}

      {/* Selected Seats */}
      {selectedTickets.length > 0 && (
        <Paper sx={{ p: { xs: 2, sm: 3 }, mt: 4, bgcolor: 'primary.light', color: 'primary.contrastText' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
            Selected Seats ({selectedTickets.length})
          </Typography>
          <List dense>
            {selectedTickets.map(ticket => (
              <ListItem key={ticket.id} sx={{ px: { xs: 0, sm: 2 } }}>
                <ListItemText
                  primary={
                    <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                      Section {ticket.section}, Row {ticket.row}, Seat {ticket.seatNumber}
                    </Typography>
                  }
                  secondary={
                    <Typography sx={{ fontSize: { xs: '0.8rem', sm: '0.875rem' }, color: 'primary.contrastText', opacity: 0.8 }}>
                      {ticket.category.toUpperCase()} - ${ticket.price}
                    </Typography>
                  }
                />
                <ListItemSecondaryAction>
                  <IconButton 
                    edge="end" 
                    onClick={() => removeTicket(ticket.id)}
                    sx={{ color: 'primary.contrastText' }}
                    size="small"
                  >
                    <DeleteIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
          <Divider sx={{ my: 2, bgcolor: 'primary.contrastText' }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
            Total: ${getTotalAmount().toFixed(2)}
          </Typography>
        </Paper>
      )}
    </Box>
  );

  const renderBookingReview = () => (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3, fontSize: { xs: '1.5rem', sm: '2rem' } }}>
        Review Your Booking
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card sx={{ mb: { xs: 2, sm: 3 } }}>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
                Race Details
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                  <strong>Event:</strong> {race?.name}
                </Typography>
                <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                  <strong>Location:</strong> {race?.location}, {race?.country}
                </Typography>
                <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                  <strong>Date:</strong> {new Date(race?.date).toLocaleDateString()}
                </Typography>
                <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                  <strong>Circuit:</strong> {race?.circuit}
                </Typography>
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ mb: { xs: 2, sm: 3 } }}>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
                Selected Seats
              </Typography>
              {selectedTickets.map(ticket => (
                <Box key={ticket.id} sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: { xs: 'flex-start', sm: 'center' },
                  flexDirection: { xs: 'column', sm: 'row' },
                  mb: 1,
                  gap: { xs: 0.5, sm: 0 }
                }}>
                  <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                    Section {ticket.section}, Row {ticket.row}, Seat {ticket.seatNumber} ({ticket.category.toUpperCase()})
                  </Typography>
                  <Typography sx={{ fontWeight: 'bold', fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                    ${ticket.price}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <TextField
                label="Special Requests (Optional)"
                multiline
                rows={3}
                fullWidth
                value={bookingData.specialRequests}
                onChange={(e) => setBookingData(prev => ({ ...prev, specialRequests: e.target.value }))}
                placeholder="Any special requirements or requests..."
                size={window.innerWidth < 600 ? "small" : "medium"}
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', position: { lg: 'sticky' }, top: { lg: 20 } }}>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
                Order Summary
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                  Seats ({selectedTickets.length})
                </Typography>
                <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                  ${getTotalAmount().toFixed(2)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>Service Fee</Typography>
                <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>$5.00</Typography>
              </Box>
              <Divider sx={{ my: 2, bgcolor: 'primary.contrastText' }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
                  Total
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
                  ${(getTotalAmount() + 5).toFixed(2)}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  const renderPayment = () => (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3, fontSize: { xs: '1.5rem', sm: '2rem' } }}>
        Payment
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
                Payment Method
              </Typography>
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Payment Method</InputLabel>
                <Select
                  value={bookingData.paymentMethod}
                  label="Payment Method"
                  onChange={(e) => setBookingData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                  size={window.innerWidth < 600 ? "small" : "medium"}
                >
                  <MenuItem value="card">Credit/Debit Card</MenuItem>
                  <MenuItem value="paypal">PayPal</MenuItem>
                  <MenuItem value="bank_transfer">Bank Transfer</MenuItem>
                  <MenuItem value="digital_wallet">Digital Wallet</MenuItem>
                </Select>
              </FormControl>

              <Alert severity="info" sx={{ mb: 2 }}>
                <strong>Secure Payment:</strong> Your payment information is encrypted and secure. 
                You will be charged ${(getTotalAmount() + 5).toFixed(2)} for {selectedTickets.length} seat(s).
              </Alert>

              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={() => setShowPaymentDialog(true)}
                startIcon={<PaymentIcon />}
                sx={{ 
                  py: { xs: 1.5, sm: 2 },
                  fontSize: { xs: '1rem', sm: '1.1rem' }
                }}
              >
                Process Payment - ${(getTotalAmount() + 5).toFixed(2)}
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
                Booking Summary
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                Please review your booking details before payment.
              </Typography>
              {selectedTickets.map(ticket => (
                <Typography key={ticket.id} variant="body2" sx={{ mb: 0.5, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                  • Section {ticket.section}, Row {ticket.row}, Seat {ticket.seatNumber}
                </Typography>
              ))}
              <Divider sx={{ my: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
                Total: ${(getTotalAmount() + 5).toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  const renderConfirmation = () => (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
        Booking Confirmed!
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        Thank you for your purchase. Your tickets have been confirmed.
      </Typography>
      
      <Paper sx={{ p: 3, mb: 4, maxWidth: 500, mx: 'auto' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
          Booking Details
        </Typography>
        <Typography><strong>Event:</strong> {race?.name}</Typography>
        <Typography><strong>Date:</strong> {new Date(race?.date).toLocaleDateString()}</Typography>
        <Typography><strong>Seats:</strong> {selectedTickets.length}</Typography>
        <Typography><strong>Total Paid:</strong> ${(getTotalAmount() + 5).toFixed(2)}</Typography>
      </Paper>

      <Grid container spacing={2} justifyContent="center">
        <Grid item>
          <Button
            variant="contained"
            startIcon={<ReceiptIcon />}
            onClick={() => navigate('/dashboard')}
          >
            View My Bookings
          </Button>
        </Grid>
        <Grid item>
          <Button
            variant="outlined"
            onClick={() => navigate('/races')}
          >
            Browse More Races
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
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
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, sm: 6, md: 8 }, px: { xs: 2, sm: 3 } }}>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Typography
          variant="h3"
          sx={{ 
            fontWeight: 'bold', 
            mb: 2, 
            color: 'secondary.main',
            fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' },
            textAlign: { xs: 'center', sm: 'left' }
          }}
        >
          Book Tickets
        </Typography>
        
        <Typography 
          variant="h5" 
          color="text.secondary" 
          sx={{ 
            mb: 4,
            fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.5rem' },
            textAlign: { xs: 'center', sm: 'left' }
          }}
        >
          {race?.name} - {race?.location}
        </Typography>

        {/* Reservation Timer */}
        {reservationTimer && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            Seats reserved! Complete your booking within 15 minutes or your reservation will expire.
          </Alert>
        )}

        {/* Stepper */}
        <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4 }}>
          <Stepper 
            activeStep={activeStep} 
            alternativeLabel
            sx={{
              '& .MuiStepLabel-label': {
                fontSize: { xs: '0.8rem', sm: '0.875rem' },
                mt: { xs: 0.5, sm: 1 }
              }
            }}
          >
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        {/* Main Content */}
        <Paper sx={{ p: { xs: 2, sm: 3, md: 4 }, mb: 4 }}>
          {activeStep === 0 && renderSeatSelection()}
          {activeStep === 1 && renderBookingReview()}
          {activeStep === 2 && renderPayment()}
          {activeStep === 3 && renderConfirmation()}
        </Paper>

        {/* Navigation Buttons */}
        {activeStep < 3 && (
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 2, sm: 0 }
          }}>
            <Button
              onClick={handleBack}
              disabled={activeStep === 0}
              variant="outlined"
              sx={{ 
                order: { xs: 2, sm: 1 },
                width: { xs: '100%', sm: 'auto' }
              }}
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              variant="contained"
              disabled={activeStep === 0 && selectedTickets.length === 0}
              sx={{ 
                order: { xs: 1, sm: 2 },
                width: { xs: '100%', sm: 'auto' }
              }}
            >
              {activeStep === 2 ? 'Review Payment' : 'Next'}
            </Button>
          </Box>
        )}

        {/* Payment Confirmation Dialog */}
        <Dialog open={showPaymentDialog} onClose={() => setShowPaymentDialog(false)}>
          <DialogTitle>Confirm Payment</DialogTitle>
          <DialogContent>
            <Typography sx={{ mb: 2 }}>
              You are about to pay <strong>${(getTotalAmount() + 5).toFixed(2)}</strong> for {selectedTickets.length} seat(s).
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Payment method: {bookingData.paymentMethod.replace('_', ' ').toUpperCase()}
            </Typography>
            <Alert severity="info" sx={{ mt: 2 }}>
              This is a demo payment. In a real application, you would be redirected to a secure payment processor.
            </Alert>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setShowPaymentDialog(false)}>Cancel</Button>
            <Button 
              onClick={handleBooking} 
              variant="contained"
              disabled={processingPayment}
            >
              {processingPayment ? <CircularProgress size={20} /> : 'Confirm Payment'}
            </Button>
          </DialogActions>
        </Dialog>
      </motion.div>
    </Container>
  );
};

export default TicketBooking;
