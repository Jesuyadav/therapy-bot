import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Box, Paper, Chip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { getEmotionColor, getEmotionDescription } from '../utils/helpers';
import { slideInLeft, slideInRight } from '../utils/animations';

const Message = ({ message, showEmotionLabel = false }) => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';
  const isUser = message.role === 'user';
  
  // Animation variant based on message sender
  const animationVariant = isUser ? slideInRight : slideInLeft;
  
  // Style based on sender
  const messageStyle = {
    maxWidth: '80%',
    padding: '12px 16px',
    borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
    marginBottom: '8px',
    backgroundColor: isUser 
      ? theme.palette.primary.main 
      : theme.palette.mode === 'dark' 
        ? theme.palette.background.paper 
        : '#F0F0F0',
    color: isUser 
      ? theme.palette.primary.contrastText 
      : theme.palette.text.primary,
    alignSelf: isUser ? 'flex-end' : 'flex-start',
    boxShadow: theme.palette.mode === 'dark' 
      ? '0 2px 8px rgba(0, 0, 0, 0.3)' 
      : '0 2px 8px rgba(0, 0, 0, 0.1)',
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isUser ? 'flex-end' : 'flex-start',
        width: '100%',
        mb: 2,
      }}
    >
      {/* Emotion label (only for user messages when enabled) */}
      {showEmotionLabel && isUser && message.emotion && (
        <Chip
          label={getEmotionDescription(message.emotion)}
          size="small"
          sx={{
            mb: 0.5,
            backgroundColor: getEmotionColor(message.emotion, isDarkMode),
            color: '#fff',
            fontSize: '0.7rem',
            height: '20px',
          }}
        />
      )}
      
      {/* Message bubble */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={animationVariant}
        style={{ alignSelf: isUser ? 'flex-end' : 'flex-start' }}
      >
        <Paper elevation={0} sx={messageStyle}>
          <Typography variant="body1">
            {message.content}
          </Typography>
        </Paper>
      </motion.div>
      
      {/* Timestamp (optional) */}
      {message.timestamp && (
        <Typography 
          variant="caption" 
          sx={{ 
            mt: 0.5, 
            color: theme.palette.text.secondary,
            fontSize: '0.7rem',
          }}
        >
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Typography>
      )}
    </Box>
  );
};

export default Message;