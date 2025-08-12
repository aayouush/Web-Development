import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  Paper,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  DirectionsCar as RaceIcon,
  People as UsersIcon,
  ConfirmationNumber as BookingIcon,
  Analytics as AnalyticsIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Visibility as ViewIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';

const AdminPanel = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalRaces: 0,
    totalBookings: 0,
    totalRevenue: 0
  });
  const [races, setRaces] = useState([]);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [dialogType, setDialogType] = useState('');
  const [formData, setFormData] = useState({});

  const { user } = useAuth();
  const { showNotification } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if user is admin
    if (user?.role !== 'admin') {
      showNotification('Access denied. Admin privileges required.', 'error');
      navigate('/');
      return;
    }
    
    fetchStats();
    fetchRaces();
    fetchUsers();
    fetchBookings();
  }, [user, navigate, showNotification]);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/admin/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchRaces = async () => {
    try {
      const response = await axios.get('/races');
      setRaces(response.data);
    } catch (error) {
      console.error('Error fetching races:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/admin/users');
      setUsers(response.data.rows || response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get('/admin/bookings');
      setBookings(response.data.rows || response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const handleEdit = (item, type) => {
    setSelectedItem(item);
    setDialogType(type);
    
    // Initialize form data based on type
    if (type === 'race') {
      setFormData({
        name: item?.name || '',
        location: item?.location || '',
        country: item?.country || '',
        circuit: item?.circuit || '',
        date: item?.date ? item.date.split('T')[0] : '',
        totalSeats: item?.totalSeats || '',
        basePrice: item?.basePrice || '',
        status: item?.status || 'upcoming',
        description: item?.description || ''
      });
    } else if (type === 'user') {
      setFormData({
        firstName: item?.firstName || '',
        lastName: item?.lastName || '',
        email: item?.email || '',
        role: item?.role || 'user',
        isActive: item?.isActive !== undefined ? item.isActive : true
      });
    } else if (type === 'booking') {
      setFormData({
        status: item?.status || 'pending'
      });
    }
    
    setOpenDialog(true);
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      
      if (dialogType === 'race') {
        if (selectedItem) {
          // Update existing race
          await axios.put(`/admin/races/${selectedItem.id}`, formData);
          showNotification('Race updated successfully', 'success');
        } else {
          // Create new race
          await axios.post('/admin/races', formData);
          showNotification('Race created successfully', 'success');
        }
        fetchRaces();
      } else if (dialogType === 'user') {
        if (selectedItem) {
          // Update existing user
          const updateData = { ...formData };
          delete updateData.email; // Don't update email
          await axios.put(`/admin/users/${selectedItem.id}`, updateData);
          showNotification('User updated successfully', 'success');
        }
        fetchUsers();
      } else if (dialogType === 'booking') {
        if (selectedItem) {
          // Update booking status
          await axios.put(`/admin/bookings/${selectedItem.id}`, { status: formData.status });
          showNotification('Booking updated successfully', 'success');
        }
        fetchBookings();
      }
      
      fetchStats();
      setOpenDialog(false);
      setSelectedItem(null);
      setFormData({});
      
    } catch (error) {
      showNotification('Error saving changes', 'error');
      console.error('Save error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    try {
      setLoading(true);
      await axios.delete(`/admin/${type}/${id}`);
      
      showNotification('Item deleted successfully', 'success');
      // Refresh data
      if (type === 'races') fetchRaces();
      else if (type === 'users') fetchUsers();
      else if (type === 'bookings') fetchBookings();
      fetchStats();
    } catch (error) {
      showNotification('Error deleting item', 'error');
    } finally {
      setLoading(false);
    }
  };

  const renderDashboard = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} lg={3}>
        <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', height: '100%' }}>
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', color: 'white', flexDirection: { xs: 'column', sm: 'row' } }}>
              <UsersIcon sx={{ fontSize: { xs: 30, sm: 40 }, mr: { xs: 0, sm: 2 }, mb: { xs: 1, sm: 0 } }} />
              <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', fontSize: { xs: '1.5rem', sm: '2rem' } }}>
                  {stats.totalUsers}
                </Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Total Users</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} sm={6} lg={3}>
        <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', height: '100%' }}>
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', color: 'white', flexDirection: { xs: 'column', sm: 'row' } }}>
              <RaceIcon sx={{ fontSize: { xs: 30, sm: 40 }, mr: { xs: 0, sm: 2 }, mb: { xs: 1, sm: 0 } }} />
              <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', fontSize: { xs: '1.5rem', sm: '2rem' } }}>
                  {stats.totalRaces}
                </Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Total Races</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} sm={6} lg={3}>
        <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', height: '100%' }}>
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', color: 'white', flexDirection: { xs: 'column', sm: 'row' } }}>
              <BookingIcon sx={{ fontSize: { xs: 30, sm: 40 }, mr: { xs: 0, sm: 2 }, mb: { xs: 1, sm: 0 } }} />
              <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', fontSize: { xs: '1.5rem', sm: '2rem' } }}>
                  {stats.totalBookings}
                </Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Total Bookings</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} sm={6} lg={3}>
        <Card sx={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', height: '100%' }}>
          <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', color: 'white', flexDirection: { xs: 'column', sm: 'row' } }}>
              <AnalyticsIcon sx={{ fontSize: { xs: 30, sm: 40 }, mr: { xs: 0, sm: 2 }, mb: { xs: 1, sm: 0 } }} />
              <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', fontSize: { xs: '1.5rem', sm: '2rem' } }}>
                  ${stats.totalRevenue}
                </Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Total Revenue</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderRaceManagement = () => (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          Race Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleEdit(null, 'race')}
        >
          Add Race
        </Button>
      </Box>
      
      <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Name</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', sm: 'table-cell' } }}>Location</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Date</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', md: 'table-cell' } }}>Status</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', lg: 'table-cell' } }}>Available Seats</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {races.map((race) => (
              <TableRow key={race.id}>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>{race.name}</TableCell>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', sm: 'table-cell' } }}>
                  {race.location}, {race.country}
                </TableCell>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                  {new Date(race.date).toLocaleDateString()}
                </TableCell>
                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                  <Chip 
                    label={race.status} 
                    color={race.status === 'upcoming' ? 'primary' : 'default'}
                    size="small"
                  />
                </TableCell>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', lg: 'table-cell' } }}>
                  {race.availableSeats} / {race.totalSeats}
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton onClick={() => handleEdit(race, 'race')} size="small">
                      <EditIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />
                    </IconButton>
                    <IconButton onClick={() => handleDelete(race.id, 'races')} size="small">
                      <DeleteIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );

  const renderUserManagement = () => (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
        User Management
      </Typography>
      
      <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Name</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', sm: 'table-cell' } }}>Email</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Role</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', md: 'table-cell' } }}>Status</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', lg: 'table-cell' } }}>Last Login</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                  {user.firstName} {user.lastName}
                </TableCell>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', sm: 'table-cell' } }}>
                  {user.email}
                </TableCell>
                <TableCell>
                  <Chip 
                    label={user.role} 
                    color={user.role === 'admin' ? 'error' : 'primary'}
                    size="small"
                  />
                </TableCell>
                <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                  <Chip 
                    label={user.isActive ? 'Active' : 'Inactive'} 
                    color={user.isActive ? 'success' : 'default'}
                    size="small"
                  />
                </TableCell>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', lg: 'table-cell' } }}>
                  {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton onClick={() => handleEdit(user, 'user')} size="small">
                      <EditIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />
                    </IconButton>
                    {user.role !== 'admin' && (
                      <IconButton onClick={() => handleDelete(user.id, 'users')} size="small">
                        <DeleteIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />
                      </IconButton>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );

  const renderBookingManagement = () => (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
        Booking Management
      </Typography>
      
      <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Booking ID</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', sm: 'table-cell' } }}>User</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', md: 'table-cell' } }}>Race</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', lg: 'table-cell' } }}>Seats</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Total Amount</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Status</TableCell>
              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>#{booking.id}</TableCell>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', sm: 'table-cell' } }}>
                  {booking.user?.firstName} {booking.user?.lastName}
                </TableCell>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', md: 'table-cell' } }}>
                  {booking.race?.name}
                </TableCell>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' }, display: { xs: 'none', lg: 'table-cell' } }}>
                  {booking.quantity}
                </TableCell>
                <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>${booking.totalAmount}</TableCell>
                <TableCell>
                  <Chip 
                    label={booking.status} 
                    color={
                      booking.status === 'confirmed' ? 'success' : 
                      booking.status === 'pending' ? 'warning' : 'error'
                    }
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <IconButton onClick={() => handleEdit(booking, 'booking')} size="small">
                    <ViewIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );

  const renderEditDialog = () => {
    if (!selectedItem && dialogType !== 'race') return null;

    const isRace = dialogType === 'race';
    const isUser = dialogType === 'user';
    const isBooking = dialogType === 'booking';
    const isNew = !selectedItem;

    return (
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {isNew ? `Add New ${dialogType.charAt(0).toUpperCase() + dialogType.slice(1)}` : 
           `Edit ${dialogType.charAt(0).toUpperCase() + dialogType.slice(1)}`}
        </DialogTitle>
        <DialogContent>
          {isRace && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
              <TextField
                label="Race Name"
                value={formData.name || ''}
                onChange={(e) => handleFormChange('name', e.target.value)}
                fullWidth
              />
              <TextField
                label="Location"
                value={formData.location || ''}
                onChange={(e) => handleFormChange('location', e.target.value)}
                fullWidth
              />
              <TextField
                label="Country"
                value={formData.country || ''}
                onChange={(e) => handleFormChange('country', e.target.value)}
                fullWidth
              />
              <TextField
                label="Circuit"
                value={formData.circuit || ''}
                onChange={(e) => handleFormChange('circuit', e.target.value)}
                fullWidth
              />
              <TextField
                label="Date"
                type="date"
                value={formData.date || ''}
                onChange={(e) => handleFormChange('date', e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
              <TextField
                label="Total Seats"
                type="number"
                value={formData.totalSeats || ''}
                onChange={(e) => handleFormChange('totalSeats', e.target.value)}
                fullWidth
              />
              <TextField
                label="Base Price"
                type="number"
                value={formData.basePrice || ''}
                onChange={(e) => handleFormChange('basePrice', e.target.value)}
                fullWidth
              />
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={formData.status || 'upcoming'}
                  onChange={(e) => handleFormChange('status', e.target.value)}
                  label="Status"
                >
                  <MenuItem value="upcoming">Upcoming</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="cancelled">Cancelled</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
          
          {isUser && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
              <TextField
                label="First Name"
                value={formData.firstName || ''}
                onChange={(e) => handleFormChange('firstName', e.target.value)}
                fullWidth
              />
              <TextField
                label="Last Name"
                value={formData.lastName || ''}
                onChange={(e) => handleFormChange('lastName', e.target.value)}
                fullWidth
              />
              <TextField
                label="Email"
                value={formData.email || ''}
                fullWidth
                disabled
              />
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select
                  value={formData.role || 'user'}
                  onChange={(e) => handleFormChange('role', e.target.value)}
                  label="Role"
                >
                  <MenuItem value="user">User</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={formData.isActive ? 'active' : 'inactive'}
                  onChange={(e) => handleFormChange('isActive', e.target.value === 'active')}
                  label="Status"
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}

          {isBooking && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
              <TextField
                label="Booking ID"
                value={`#${selectedItem?.id}`}
                fullWidth
                disabled
              />
              <TextField
                label="User"
                value={`${selectedItem?.user?.firstName} ${selectedItem?.user?.lastName}`}
                fullWidth
                disabled
              />
              <TextField
                label="Race"
                value={selectedItem?.race?.name}
                fullWidth
                disabled
              />
              <TextField
                label="Seats"
                value={selectedItem?.quantity}
                fullWidth
                disabled
              />
              <TextField
                label="Total Amount"
                value={`$${selectedItem?.totalAmount}`}
                fullWidth
                disabled
              />
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={formData.status || 'pending'}
                  onChange={(e) => handleFormChange('status', e.target.value)}
                  label="Status"
                >
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="confirmed">Confirmed</MenuItem>
                  <MenuItem value="cancelled">Cancelled</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? <CircularProgress size={20} /> : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>
    );
  };

  if (user?.role !== 'admin') {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Alert severity="error">
          Access denied. Admin privileges required.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 4 }, px: { xs: 1, sm: 2 } }}>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Typography
          variant="h3"
          sx={{ 
            fontWeight: 'bold', 
            mb: 4, 
            color: 'secondary.main',
            fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3rem' },
            textAlign: { xs: 'center', sm: 'left' }
          }}
        >
          Admin Panel
        </Typography>

        <Paper sx={{ mb: 3, overflow: 'hidden' }}>
          <Tabs 
            value={currentTab} 
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                minWidth: { xs: 'auto', sm: 90 },
                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                px: { xs: 1, sm: 3 }
              }
            }}
          >
            <Tab 
              label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <DashboardIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />
                <Box sx={{ display: { xs: 'none', sm: 'block' } }}>Dashboard</Box>
              </Box>} 
            />
            <Tab 
              label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <RaceIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />
                <Box sx={{ display: { xs: 'none', sm: 'block' } }}>Races</Box>
              </Box>} 
            />
            <Tab 
              label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <UsersIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />
                <Box sx={{ display: { xs: 'none', sm: 'block' } }}>Users</Box>
              </Box>} 
            />
            <Tab 
              label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <BookingIcon sx={{ fontSize: { xs: 16, sm: 20 } }} />
                <Box sx={{ display: { xs: 'none', sm: 'block' } }}>Bookings</Box>
              </Box>} 
            />
          </Tabs>
        </Paper>

        <Paper sx={{ p: { xs: 2, sm: 3 } }}>
          {currentTab === 0 && renderDashboard()}
          {currentTab === 1 && renderRaceManagement()}
          {currentTab === 2 && renderUserManagement()}
          {currentTab === 3 && renderBookingManagement()}
        </Paper>

        {renderEditDialog()}
      </motion.div>
    </Container>
  );
};

export default AdminPanel;