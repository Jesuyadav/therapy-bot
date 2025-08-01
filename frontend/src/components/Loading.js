import React from 'react';
import { motion } from 'framer-motion';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { pulse } from '../utils/animations';

const Loading = ({ message = 'Thinking...' }) => {
  const theme = useTheme();

  // Dot animation variants
  const dotVariants = {
    hidden: { opacity: 0 },
    visible: (i) => ({
      opacity: [0.2, 1, 0.2],
      transition: {
        repeat: Infinity,
        duration: 1.5,
        delay: i * 0.2,
      },
    }),
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        p: 2,
        maxWidth: '80%',
        borderRadius: '18px 18px 18px 4px',
        backgroundColor: theme.palette.mode === 'dark' 
          ? theme.palette.background.paper 
          : '#F0F0F0',
        boxShadow: theme.palette.mode === 'dark' 
          ? '0 2px 8px rgba(0, 0, 0, 0.3)' 
          : '0 2px 8px rgba(0, 0, 0, 0.1)',
        mb: 2,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <motion.div
          variants={pulse}
          initial="hidden"
          animate="visible"
        >
          <CircularProgress 
            size={20} 
            thickness={5} 
            sx={{ 
              color: theme.palette.primary.main,
              mr: 1.5 
            }} 
          />
        </motion.div>
        
        <Typography variant="body1" sx={{ mr: 0.5 }}>
          {message}
        </Typography>
        
        {/* Animated dots */}
        <Box sx={{ display: 'flex' }}>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              custom={i}
              variants={dotVariants}
              initial="hidden"
              animate="visible"
            >
              <Typography 
                variant="body1" 
                component="span" 
                sx={{ mx: 0.1, fontWeight: 'bold' }}
              >
                .
              </Typography>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Loading;