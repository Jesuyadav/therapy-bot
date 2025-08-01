import React from 'react';
import { Box, Container, Typography, Link, Divider, useTheme } from '@mui/material';
import { motion } from 'framer-motion';

const Footer = () => {
  const theme = useTheme();
  
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: theme.palette.mode === 'light' 
          ? theme.palette.grey[100] 
          : theme.palette.grey[900],
      }}
    >
      <Container maxWidth="lg">
        <Divider sx={{ mb: 3 }} />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'center', md: 'flex-start' } }}>
            <Box sx={{ mb: { xs: 2, md: 0 }, textAlign: { xs: 'center', md: 'left' } }}>
              <Typography variant="h6" color="primary" gutterBottom>
                <span role="img" aria-label="heart" style={{ marginRight: '8px' }}>💙</span>
                Companion.AI
              </Typography>
              <Typography variant="body2" color="text.secondary">
                An empathetic therapy bot for mental health support
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: 2, sm: 4 }, textAlign: { xs: 'center', md: 'left' } }}>
              <Box>
                <Typography variant="subtitle2" color="primary" gutterBottom>
                  Navigation
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Link href="/" color="text.secondary" underline="hover" sx={{ mb: 0.5 }}>
                    Home
                  </Link>
                  <Link href="/chat" color="text.secondary" underline="hover" sx={{ mb: 0.5 }}>
                    Chat
                  </Link>
                  <Link href="/resources" color="text.secondary" underline="hover" sx={{ mb: 0.5 }}>
                    Resources
                  </Link>
                  <Link href="/about" color="text.secondary" underline="hover">
                    About
                  </Link>
                </Box>
              </Box>
              
              <Box>
                <Typography variant="subtitle2" color="primary" gutterBottom>
                  Resources
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Link href="https://www.nami.org/" target="_blank" rel="noopener" color="text.secondary" underline="hover" sx={{ mb: 0.5 }}>
                    NAMI
                  </Link>
                  <Link href="https://www.crisistextline.org/" target="_blank" rel="noopener" color="text.secondary" underline="hover" sx={{ mb: 0.5 }}>
                    Crisis Text Line
                  </Link>
                  <Link href="https://suicidepreventionlifeline.org/" target="_blank" rel="noopener" color="text.secondary" underline="hover">
                    Suicide Prevention Lifeline
                  </Link>
                </Box>
              </Box>
            </Box>
          </Box>
        </motion.div>
        
        <Box mt={3} textAlign="center">
          <Typography variant="body2" color="text.secondary">
            {'© '}
            {new Date().getFullYear()}
            {' Companion.AI. All rights reserved.'}
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>
            This is a project for educational purposes. Not a substitute for professional mental health services.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;