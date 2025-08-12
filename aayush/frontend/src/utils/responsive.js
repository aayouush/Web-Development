// Responsive utilities for F1 Booking App
import { useTheme, useMediaQuery } from '@mui/material';

// Custom hook for responsive breakpoints
export const useResponsive = () => {
  const theme = useTheme();
  
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const isLarge = useMediaQuery(theme.breakpoints.up('lg'));
  
  return {
    isMobile,
    isTablet,
    isDesktop,
    isLarge,
    // Utility functions
    getSpacing: (mobile, tablet, desktop) => {
      if (isMobile) return mobile;
      if (isTablet) return tablet;
      return desktop;
    },
    getFontSize: (mobile, tablet, desktop) => {
      if (isMobile) return mobile;
      if (isTablet) return tablet;
      return desktop;
    },
    getColumns: (mobile, tablet, desktop) => {
      if (isMobile) return mobile;
      if (isTablet) return tablet;
      return desktop;
    }
  };
};

// Responsive grid breakpoints
export const responsiveBreakpoints = {
  xs: 12,
  sm: 6,
  md: 4,
  lg: 3,
  xl: 2
};

// Responsive spacing values
export const responsiveSpacing = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4
};

// Responsive font sizes
export const responsiveFontSizes = {
  h1: { xs: '1.75rem', sm: '2.5rem', md: '3.5rem', lg: '4rem' },
  h2: { xs: '1.5rem', sm: '2rem', md: '2.5rem', lg: '3rem' },
  h3: { xs: '1.25rem', sm: '1.75rem', md: '2rem', lg: '2.5rem' },
  h4: { xs: '1.125rem', sm: '1.5rem', md: '1.75rem', lg: '2rem' },
  h5: { xs: '1rem', sm: '1.25rem', md: '1.5rem' },
  h6: { xs: '0.875rem', sm: '1rem', md: '1.125rem' },
  body1: { xs: '0.875rem', sm: '1rem' },
  body2: { xs: '0.75rem', sm: '0.875rem' },
  button: { xs: '0.8rem', sm: '0.875rem', md: '1rem' }
};

// Responsive container padding
export const responsiveContainerPadding = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4
};

// Responsive card padding
export const responsiveCardPadding = {
  xs: 2,
  sm: 3,
  md: 4
};

// Mobile-first responsive styles
export const responsiveStyles = {
  // Container styles
  container: {
    py: { xs: 4, sm: 6, md: 8 },
    px: { xs: 2, sm: 3, md: 4 }
  },
  
  // Card styles
  card: {
    p: { xs: 2, sm: 3 },
    borderRadius: { xs: 2, sm: 3 }
  },
  
  // Button styles
  button: {
    px: { xs: 2, sm: 3, md: 4 },
    py: { xs: 1, sm: 1.5 },
    fontSize: { xs: '0.85rem', sm: '0.875rem', md: '1rem' }
  },
  
  // Typography styles
  title: {
    fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
    textAlign: { xs: 'center', sm: 'left' },
    mb: { xs: 3, sm: 4, md: 6 }
  },
  
  subtitle: {
    fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' },
    textAlign: { xs: 'center', sm: 'left' },
    mb: { xs: 2, sm: 3 }
  },
  
  // Form styles
  formField: {
    mb: { xs: 2, sm: 3 }
  },
  
  // Grid styles
  gridContainer: {
    spacing: { xs: 2, sm: 3, md: 4 }
  },
  
  // Paper styles
  paper: {
    p: { xs: 2, sm: 3, md: 4 },
    borderRadius: { xs: 2, sm: 3 }
  },
  
  // Table styles for mobile
  mobileTable: {
    '& .MuiTableCell-root': {
      padding: { xs: '8px 4px', sm: '16px' },
      fontSize: { xs: '0.75rem', sm: '0.875rem' }
    }
  },
  
  // Dialog styles for mobile
  mobileDialog: {
    '& .MuiDialog-paper': {
      margin: { xs: 1, sm: 4 },
      maxWidth: { xs: 'calc(100% - 16px)', sm: 'calc(100% - 64px)' }
    }
  },
  
  // Stepper styles for mobile
  mobileStepper: {
    '& .MuiStepLabel-label': {
      fontSize: { xs: '0.75rem', sm: '0.875rem' },
      mt: { xs: 0.5, sm: 1 }
    },
    '& .MuiStepIcon-root': {
      width: { xs: 20, sm: 24 },
      height: { xs: 20, sm: 24 },
      fontSize: { xs: '0.75rem', sm: '1rem' }
    }
  }
};

// Utility function to get responsive values
export const getResponsiveValue = (values, breakpoint) => {
  if (typeof values === 'object' && values !== null) {
    return values[breakpoint] || values.xs || values;
  }
  return values;
};

// Helper function for responsive grid columns
export const getResponsiveGridProps = (mobile = 12, tablet = 6, desktop = 4, large = 3) => ({
  xs: mobile,
  sm: tablet,
  md: desktop,
  lg: large
});

// Helper function for responsive spacing
export const getResponsiveSpacing = (mobile = 2, tablet = 3, desktop = 4) => ({
  xs: mobile,
  sm: tablet,
  md: desktop
});

// Helper function for responsive font sizes
export const getResponsiveFontSize = (mobile, tablet, desktop) => ({
  xs: mobile,
  sm: tablet,
  md: desktop
});

export default {
  useResponsive,
  responsiveBreakpoints,
  responsiveSpacing,
  responsiveFontSizes,
  responsiveContainerPadding,
  responsiveCardPadding,
  responsiveStyles,
  getResponsiveValue,
  getResponsiveGridProps,
  getResponsiveSpacing,
  getResponsiveFontSize
};
