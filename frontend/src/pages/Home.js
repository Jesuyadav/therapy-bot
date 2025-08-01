import React from 'react';
import { Box, Typography, Button, Container, Grid, Paper, useTheme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import ChatIcon from '@mui/icons-material/Chat';
import PsychologyIcon from '@mui/icons-material/Psychology';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import SecurityIcon from '@mui/icons-material/Security';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

const Home = () => {
  const theme = useTheme();
  
  const features = [
    {
      icon: <ChatIcon fontSize="large" />,
      title: 'Empathetic Conversations',
      description: 'Engage in warm, validating, and non-judgmental conversations designed to help you process your thoughts and feelings.'
    },
    {
      icon: <SentimentSatisfiedAltIcon fontSize="large" />,
      title: 'Emotion Detection',
      description: 'Our AI adapts its tone and responses based on the emotions detected in your messages, providing personalized support.'
    },
    {
      icon: <PsychologyIcon fontSize="large" />,
      title: 'Multiple Personas',
      description: 'Choose from different conversation styles like "Gentle Listener" or "Mindful Coach" based on what you need in the moment.'
    },
    {
      icon: <SecurityIcon fontSize="large" />,
      title: 'Privacy & Safety',
      description: 'Your conversations stay on your device. No account needed, and we maintain strict boundaries around sensitive topics.'
    },
  ];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };
  
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box 
            sx={{ 
              textAlign: 'center', 
              py: 6,
              px: 2,
              borderRadius: 4,
              bgcolor: 'background.paper',
              boxShadow: 3,
              mb: 6
            }}
          >
            <Typography 
              variant="h2" 
              component="h1" 
              gutterBottom
              sx={{ 
                fontWeight: 600,
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: 'text',
                textFillColor: 'transparent',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Companion.AI
            </Typography>
            <Typography variant="h5" color="text.secondary" paragraph>
              An empathetic AI companion for mental health support
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph sx={{ maxWidth: 700, mx: 'auto', mb: 4 }}>
              Engage in warm, validating conversations with an AI designed to listen and support your emotional wellbeing. 
              No judgment, complete privacy, and always available when you need someone to talk to.
            </Typography>
            <Button 
              component={RouterLink} 
              to="/chat" 
              variant="contained" 
              size="large" 
              startIcon={<ChatIcon />}
              sx={{ 
                borderRadius: 30,
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                boxShadow: 4,
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                '&:hover': {
                  boxShadow: 6,
                  transform: 'translateY(-2px)'
                },
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
            >
              Start Chatting
            </Button>
          </Box>
        </motion.div>
        
        {/* Features Section */}
        <Typography 
          variant="h4" 
          component="h2" 
          gutterBottom 
          sx={{ 
            textAlign: 'center', 
            mb: 4,
            fontWeight: 500,
            color: 'primary.main'
          }}
        >
          Features
        </Typography>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div variants={itemVariants}>
                  <Paper 
                    elevation={3} 
                    sx={{ 
                      p: 3, 
                      height: '100%', 
                      display: 'flex', 
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      borderRadius: 4,
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: 6
                      }
                    }}
                  >
                    <Box 
                      sx={{ 
                        color: 'primary.main', 
                        mb: 2,
                        p: 1.5,
                        borderRadius: '50%',
                        bgcolor: 'primary.light',
                        opacity: 0.8
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
        
        {/* How It Works Section */}
        <Box sx={{ mt: 8, mb: 6 }}>
          <Typography 
            variant="h4" 
            component="h2" 
            gutterBottom 
            sx={{ 
              textAlign: 'center', 
              mb: 4,
              fontWeight: 500,
              color: 'primary.main'
            }}
          >
            How It Works
          </Typography>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Paper 
              elevation={3} 
              sx={{ 
                p: 4, 
                borderRadius: 4,
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              <Grid container spacing={4} alignItems="center">
                <Grid item xs={12} md={6}>
                  <Box>
                    <Typography variant="h5" component="h3" gutterBottom color="primary.main">
                      Simple, Private, Supportive
                    </Typography>
                    <Typography variant="body1" paragraph>
                      Companion.AI uses advanced AI technology to provide a supportive space for processing emotions and thoughts.
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                      <Box 
                        sx={{ 
                          mr: 2, 
                          mt: 0.5, 
                          bgcolor: 'primary.light', 
                          borderRadius: '50%', 
                          width: 30, 
                          height: 30, 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          color: 'primary.main'
                        }}
                      >
                        1
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" gutterBottom>
                          Choose Your Companion Style
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Select from different conversation styles based on what kind of support you need.
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                      <Box 
                        sx={{ 
                          mr: 2, 
                          mt: 0.5, 
                          bgcolor: 'primary.light', 
                          borderRadius: '50%', 
                          width: 30, 
                          height: 30, 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          color: 'primary.main'
                        }}
                      >
                        2
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" gutterBottom>
                          Share Your Thoughts
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Express yourself freely in a judgment-free space. Your conversations stay on your device.
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                      <Box 
                        sx={{ 
                          mr: 2, 
                          mt: 0.5, 
                          bgcolor: 'primary.light', 
                          borderRadius: '50%', 
                          width: 30, 
                          height: 30, 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          color: 'primary.main'
                        }}
                      >
                        3
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" gutterBottom>
                          Receive Empathetic Responses
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Get responses that adapt to your emotional state, providing validation and support.
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Box 
                    sx={{ 
                      display: 'flex', 
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: '100%'
                    }}
                  >
                    <Box 
                      component="img"
                      src="https://via.placeholder.com/500x300?text=Companion.AI+Interface"
                      alt="Companion.AI Interface"
                      sx={{ 
                        maxWidth: '100%', 
                        height: 'auto', 
                        borderRadius: 2,
                        boxShadow: 3
                      }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </motion.div>
        </Box>
        
        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Box 
            sx={{ 
              textAlign: 'center', 
              py: 5,
              px: 2,
              borderRadius: 4,
              bgcolor: 'primary.light',
              color: 'primary.contrastText',
              mb: 4
            }}
          >
            <Typography variant="h5" gutterBottom>
              Ready to start a conversation?
            </Typography>
            <Typography variant="body1" paragraph sx={{ maxWidth: 700, mx: 'auto', mb: 3 }}>
              Companion.AI is here to listen whenever you need support, day or night.
            </Typography>
            <Button 
              component={RouterLink} 
              to="/chat" 
              variant="contained" 
              size="large"
              sx={{ 
                bgcolor: 'white',
                color: 'primary.main',
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.9)'
                }
              }}
            >
              Start Chatting Now
            </Button>
          </Box>
        </motion.div>
        
        {/* Disclaimer */}
        <Box sx={{ textAlign: 'center', mt: 4, mb: 2 }}>
          <Typography variant="body2" color="text.secondary">
            <HelpOutlineIcon sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.5 }} />
            Companion.AI is not a substitute for professional mental health services.
            If you're experiencing a crisis, please contact a mental health professional or emergency services.
          </Typography>
          <Button 
            component={RouterLink} 
            to="/resources" 
            color="primary" 
            sx={{ mt: 1 }}
          >
            View Mental Health Resources
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Home;