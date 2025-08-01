import React from 'react';
import { Container, Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

// Import components
import ChatInterface from '../components/ChatInterface';

const Chat = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography 
            variant="h4" 
            component="h1" 
            gutterBottom
            sx={{ fontWeight: 500, color: 'primary.main' }}
          >
            Chat with Companion.AI
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            Share your thoughts in a safe, private space. Your conversations stay on your device.
          </Typography>
        </Box>
        
        <ChatInterface />
      </motion.div>
    </Container>
  );
};

export default Chat;