import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Paper, Grid, Link, Divider, Button, CircularProgress } from '@mui/material';
import { motion } from 'framer-motion';
import PhoneIcon from '@mui/icons-material/Phone';
import LanguageIcon from '@mui/icons-material/Language';
import InfoIcon from '@mui/icons-material/Info';
import axios from 'axios';

const Resources = () => {
  const [resources, setResources] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // API configuration
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
  
  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await axios.get(`${API_URL}/resources`);
        setResources(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching resources:', err);
        setError('Unable to load resources. Please try again later.');
        setLoading(false);
        
        // Fallback to default resources if API call fails
        setResources({
          crisis_resources: [
            {
              name: "National Suicide Prevention Lifeline",
              phone: "1-800-273-8255",
              website: "https://suicidepreventionlifeline.org/"
            },
            {
              name: "Crisis Text Line",
              phone: "Text HOME to 741741",
              website: "https://www.crisistextline.org/"
            },
            {
              name: "SAMHSA's National Helpline",
              phone: "1-800-662-4357",
              website: "https://www.samhsa.gov/find-help/national-helpline"
            }
          ],
          general_resources: [
            {
              name: "National Alliance on Mental Illness",
              website: "https://www.nami.org/"
            },
            {
              name: "Mental Health America",
              website: "https://www.mhanational.org/"
            }
          ]
        });
      }
    };
    
    fetchResources();
  }, [API_URL]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4
      }
    }
  };
  
  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <CircularProgress />
        <Typography variant="body1" sx={{ mt: 2 }}>
          Loading resources...
        </Typography>
      </Container>
    );
  }
  
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom
            sx={{ fontWeight: 500, color: 'primary.main' }}
          >
            Mental Health Resources
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            While Companion.AI is here to support you, sometimes you may need professional help. 
            Below are resources that can provide immediate assistance or ongoing support.
          </Typography>
        </Box>
      </motion.div>
      
      {error && (
        <Paper 
          elevation={1} 
          sx={{ 
            p: 3, 
            mb: 4, 
            bgcolor: '#ffebee',
            color: '#c62828',
            borderRadius: 2
          }}
        >
          <Typography variant="body1">{error}</Typography>
        </Paper>
      )}
      
      {resources && (
        <>
          {/* Crisis Resources */}
          <Box sx={{ mb: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <InfoIcon color="error" sx={{ mr: 1 }} />
              <Typography 
                variant="h5" 
                component="h2" 
                color="error"
                sx={{ fontWeight: 500 }}
              >
                Crisis Resources
              </Typography>
            </Box>
            <Typography variant="body1" paragraph sx={{ fontWeight: 500 }}>
              If you or someone you know is in immediate danger, please call emergency services (911 in the US) or go to your nearest emergency room.
            </Typography>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <Grid container spacing={3}>
                {resources.crisis_resources.map((resource, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <motion.div variants={itemVariants}>
                      <Paper 
                        elevation={2} 
                        sx={{ 
                          p: 3, 
                          borderRadius: 2,
                          height: '100%',
                          borderLeft: '4px solid #f44336',
                          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-3px)',
                            boxShadow: 4
                          }
                        }}
                      >
                        <Typography variant="h6" gutterBottom>
                          {resource.name}
                        </Typography>
                        
                        {resource.phone && (
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <PhoneIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                            <Typography variant="body1">
                              {resource.phone}
                            </Typography>
                          </Box>
                        )}
                        
                        {resource.website && (
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <LanguageIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                            <Link 
                              href={resource.website} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              underline="hover"
                            >
                              Visit Website
                            </Link>
                          </Box>
                        )}
                      </Paper>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </Box>
          
          <Divider sx={{ my: 6 }} />
          
          {/* General Resources */}
          <Box sx={{ mb: 6 }}>
            <Typography 
              variant="h5" 
              component="h2" 
              gutterBottom
              sx={{ fontWeight: 500, color: 'primary.main', mb: 3 }}
            >
              General Mental Health Resources
            </Typography>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              transition={{ delayChildren: 0.3 }}
            >
              <Grid container spacing={3}>
                {resources.general_resources.map((resource, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <motion.div variants={itemVariants}>
                      <Paper 
                        elevation={2} 
                        sx={{ 
                          p: 3, 
                          borderRadius: 2,
                          height: '100%',
                          borderLeft: '4px solid #6a8caf',
                          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-3px)',
                            boxShadow: 4
                          }
                        }}
                      >
                        <Typography variant="h6" gutterBottom>
                          {resource.name}
                        </Typography>
                        
                        {resource.description && (
                          <Typography variant="body2" color="text.secondary" paragraph>
                            {resource.description}
                          </Typography>
                        )}
                        
                        {resource.website && (
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <LanguageIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                            <Link 
                              href={resource.website} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              underline="hover"
                            >
                              Visit Website
                            </Link>
                          </Box>
                        )}
                      </Paper>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </Box>
        </>
      )}
      
      {/* Disclaimer */}
      <Paper 
        elevation={1} 
        sx={{ 
          p: 3, 
          borderRadius: 2,
          bgcolor: 'background.paper',
          mt: 4
        }}
      >
        <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 500 }}>
          Important Note
        </Typography>
        <Typography variant="body2" paragraph>
          Companion.AI is designed to provide emotional support through conversation, but it is not a substitute for professional mental health services.
        </Typography>
        <Typography variant="body2">
          If you're experiencing a mental health crisis, having thoughts of harming yourself or others, or need immediate support, please contact one of the crisis resources listed above or reach out to a mental health professional.
        </Typography>
      </Paper>
      
      <Box sx={{ textAlign: 'center', mt: 6 }}>
        <Button 
          variant="contained" 
          color="primary" 
          size="large" 
          href="/chat"
          sx={{ borderRadius: 30, px: 4 }}
        >
          Return to Chat
        </Button>
      </Box>
    </Container>
  );
};

export default Resources;