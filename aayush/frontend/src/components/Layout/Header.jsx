import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme
} from '@mui/material';
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  AccountCircle,
  Dashboard,
  CalendarToday,
  ExitToApp,
  AdminPanelSettings
} from '@mui/icons-material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import NotificationDropdown from '../Notifications/NotificationDropdown';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const { user, isAuthenticated, logout } = useAuth();
  const { unreadCount, showNotifications, setShowNotifications } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleProfileMenuClose();
    navigate('/');
  };

  const handleNotificationToggle = () => {
    setShowNotifications(!showNotifications);
  };

  const menuItems = [
    { text: 'Home', path: '/race', icon: null },
    { text: 'Race Calendar', path: '/races', icon: <CalendarToday /> },
  ];

  const authenticatedMenuItems = [
    { text: 'Dashboard', path: '/dashboard', icon: <Dashboard /> },
  ];

  const adminMenuItems = [
    { text: 'Admin Panel', path: '/admin', icon: <AdminPanelSettings /> },
  ];

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', py: 2 }}>
      <Typography 
        variant="h6" 
        sx={{ 
          my: 2, 
          color: 'primary.main', 
          fontWeight: 'bold',
          fontSize: { xs: '1.25rem', sm: '1.5rem' }
        }}
      >
        F1 Booking
      </Typography>
      <List sx={{ px: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
            <ListItemText>
              <Button
                component={Link}
                to={item.path}
                fullWidth
                sx={{ 
                  justifyContent: 'flex-start',
                  color: location.pathname === item.path ? 'primary.main' : 'inherit',
                  py: 1.5,
                  fontSize: '1rem',
                  textAlign: 'left'
                }}
              >
                {item.icon && <Box sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>{item.icon}</Box>}
                {item.text}
              </Button>
            </ListItemText>
          </ListItem>
        ))}
        
        {isAuthenticated && authenticatedMenuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
            <ListItemText>
              <Button
                component={Link}
                to={item.path}
                fullWidth
                sx={{ 
                  justifyContent: 'flex-start',
                  color: location.pathname === item.path ? 'primary.main' : 'inherit',
                  py: 1.5,
                  fontSize: '1rem',
                  textAlign: 'left'
                }}
              >
                {item.icon && <Box sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>{item.icon}</Box>}
                {item.text}
              </Button>
            </ListItemText>
          </ListItem>
        ))}

        {user?.role === 'admin' && adminMenuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
            <ListItemText>
              <Button
                component={Link}
                to={item.path}
                fullWidth
                sx={{ 
                  justifyContent: 'flex-start',
                  color: location.pathname === item.path ? 'primary.main' : 'inherit',
                  py: 1.5,
                  fontSize: '1rem',
                  textAlign: 'left'
                }}
              >
                {item.icon && <Box sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>{item.icon}</Box>}
                {item.text}
              </Button>
            </ListItemText>
          </ListItem>
        ))}
        
        <Box sx={{ borderTop: '1px solid', borderColor: 'divider', mt: 2, pt: 2 }}>
          {!isAuthenticated ? (
            <>
              <ListItem disablePadding sx={{ mb: 1 }}>
                <Button
                  component={Link}
                  to="/login"
                  fullWidth
                  variant="outlined"
                  sx={{ py: 1.5, fontSize: '1rem' }}
                >
                  Login
                </Button>
              </ListItem>
              <ListItem disablePadding>
                <Button
                  component={Link}
                  to="/register"
                  fullWidth
                  variant="contained"
                  sx={{ py: 1.5, fontSize: '1rem' }}
                >
                  Register
                </Button>
              </ListItem>
            </>
          ) : (
            <ListItem disablePadding>
              <Button
                onClick={handleLogout}
                fullWidth
                variant="outlined"
                color="error"
                sx={{ py: 1.5, fontSize: '1rem' }}
                startIcon={<ExitToApp />}
              >
                Logout
              </Button>
            </ListItem>
          )}
        </Box>
      </List>
    </Box>
  );

  return (
    <AppBar position="sticky" sx={{ backgroundColor: 'secondary.main' }}>
      <Toolbar>
        {isMobile && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}
        
        <Typography
          variant="h6"
          component={Link}
          to="/race"
          sx={{
            flexGrow: 1,
            textDecoration: 'none',
            color: 'inherit',
            fontWeight: 'bold',
            fontSize: '1.5rem'
          }}
        >
          🏎️ F1 Booking
        </Typography>

        {!isMobile && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {menuItems.map((item) => (
              <Button
                key={item.text}
                component={Link}
                to={item.path}
                color="inherit"
                sx={{
                  fontWeight: location.pathname === item.path ? 'bold' : 'normal',
                  color: location.pathname === item.path ? 'primary.main' : 'inherit'
                }}
              >
                {item.text}
              </Button>
            ))}
            {isAuthenticated && authenticatedMenuItems.map((item) => (
              <Button
                key={item.text}
                component={Link}
                to={item.path}
                color="inherit"
                startIcon={item.icon}
                sx={{
                  fontWeight: location.pathname === item.path ? 'bold' : 'normal',
                  color: location.pathname === item.path ? 'primary.main' : 'inherit'
                }}
              >
                {item.text}
              </Button>
            ))}
            {isAuthenticated && user?.role === 'admin' && (
              <Button
                component={Link}
                to="/admin"
                color="inherit"
                startIcon={<AdminPanelSettings />}
                sx={{
                  fontWeight: location.pathname.startsWith('/admin') ? 'bold' : 'normal',
                  color: location.pathname.startsWith('/admin') ? 'primary.main' : 'inherit'
                }}
              >
                Admin
              </Button>
            )}
          </Box>
        )}

        {isAuthenticated ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton
              color="inherit"
              onClick={handleNotificationToggle}
              sx={{ position: 'relative' }}
            >
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
            
            <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
              color="inherit"
            >
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                {user?.firstName?.charAt(0)}
              </Avatar>
            </IconButton>
            
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleProfileMenuClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <MenuItem onClick={() => { navigate('/dashboard'); handleProfileMenuClose(); }}>
                <Dashboard sx={{ mr: 1 }} />
                Dashboard
              </MenuItem>
              <MenuItem onClick={handleLogout}>
                <ExitToApp sx={{ mr: 1 }} />
                Logout
              </MenuItem>
            </Menu>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>
            <Button
              variant="contained"
              color="primary"
              component={Link}
              to="/register"
              sx={{ color: 'white' }}
            >
              Register
            </Button>
          </Box>
        )}
      </Toolbar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
        }}
      >
        {drawer}
      </Drawer>

      <NotificationDropdown />
    </AppBar>
  );
};

export default Header;
