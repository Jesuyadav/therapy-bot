import React from 'react';
import { motion } from 'framer-motion';
import { 
  Alert, 
  AlertTitle, 
  Box, 
  Button, 
  Typography 
} from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import RefreshIcon from '@mui/icons-material/Refresh';
import { fadeIn } from '../utils/animations';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      style={{ width: '100%' }}
    >
      <Alert 
        severity="error" 
        variant="outlined"
        icon={<ErrorOutlineIcon />}
        sx={{ 
          mb: 2,
          borderRadius: 2,
          '& .MuiAlert-icon': {
            alignItems: 'center'
          }
        }}
      >
        <AlertTitle sx={{ fontWeight: 600 }}>
          Something went wrong
        </AlertTitle>
        
        <Typography variant="body2" sx={{ mb: 1.5 }}>
          {message || 'There was an error connecting to the service. Please try again.'}
        </Typography>
        
        {onRetry && (
          <Box sx={{ mt: 1 }}>
            <Button
              variant="outlined"
              color="error"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={onRetry}
              sx={{ textTransform: 'none' }}
            >
              Try Again
            </Button>
          </Box>
        )}
      </Alert>
    </motion.div>
  );
};

export default ErrorMessage;