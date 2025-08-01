import { createTheme } from '@mui/material/styles';

// Define common theme properties
const commonThemeProps = {
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          padding: '8px 16px',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
          borderRadius: 12,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
  },
};

// Light theme
export const lightTheme = createTheme({
  ...commonThemeProps,
  palette: {
    mode: 'light',
    primary: {
      main: '#5E35B1', // Deep purple
      light: '#7E57C2',
      dark: '#4527A0',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#26A69A', // Teal
      light: '#4DB6AC',
      dark: '#00897B',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#E53935',
    },
    warning: {
      main: '#FFA000',
    },
    info: {
      main: '#1E88E5',
    },
    success: {
      main: '#43A047',
    },
    background: {
      default: '#F5F7FA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#212121',
      secondary: '#757575',
    },
    divider: 'rgba(0, 0, 0, 0.12)',
  },
});

// Dark theme
export const darkTheme = createTheme({
  ...commonThemeProps,
  palette: {
    mode: 'dark',
    primary: {
      main: '#7E57C2', // Lighter purple for dark mode
      light: '#9575CD',
      dark: '#5E35B1',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#4DB6AC', // Lighter teal for dark mode
      light: '#80CBC4',
      dark: '#26A69A',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#EF5350',
    },
    warning: {
      main: '#FFB74D',
    },
    info: {
      main: '#42A5F5',
    },
    success: {
      main: '#66BB6A',
    },
    background: {
      default: '#121212',
      paper: '#1E1E1E',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B0B0B0',
    },
    divider: 'rgba(255, 255, 255, 0.12)',
  },
});

// Function to get theme based on mode
export const getTheme = (mode) => {
  return mode === 'dark' ? darkTheme : lightTheme;
};

export default getTheme;