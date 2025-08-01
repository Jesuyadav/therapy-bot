import React from 'react';
import { Container, Typography, Box, Paper, Divider, Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { motion } from 'framer-motion';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import PsychologyIcon from '@mui/icons-material/Psychology';
import SecurityIcon from '@mui/icons-material/Security';
import CodeIcon from '@mui/icons-material/Code';
import { Link as RouterLink } from 'react-router-dom';

const About = () => {
  const principles = [
    'Trauma-informed approach to conversations',
    'Respect for user privacy and autonomy',
    'Non-judgmental and validating responses',
    'Clear boundaries around sensitive topics',
    'Transparency about AI limitations',
    'Redirection to professional resources when needed'
  ];
  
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
            About Companion.AI
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            Learn about our mission, approach, and the technology behind our empathetic AI companion.
          </Typography>
        </Box>
      </motion.div>
      
      <Paper elevation={2} sx={{ p: 4, borderRadius: 3, mb: 5 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom color="primary.main">
            Our Mission
          </Typography>
          <Typography variant="body1" paragraph>
            Companion.AI was created to provide accessible emotional support through technology. 
            Our mission is to offer a safe, private space where people can express themselves freely 
            and receive empathetic responses that validate their experiences.
          </Typography>
          <Typography variant="body1">
            While we recognize that AI cannot replace human connection or professional mental health care, 
            we believe technology can play a supportive role in emotional wellbeing by being available 
            when other resources might not be accessible.
          </Typography>
        </Box>
        
        <Divider sx={{ my: 4 }} />
        
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom color="primary.main">
            <PsychologyIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Our Approach
          </Typography>
          <Typography variant="body1" paragraph>
            Companion.AI is built on principles of trauma-informed care, emotional validation, and ethical AI use. 
            We've designed our AI companion to be:
          </Typography>
          
          <List>
            {principles.map((principle, index) => (
              <ListItem key={index} sx={{ py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <CheckCircleOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText primary={principle} />
              </ListItem>
            ))}
          </List>
        </Box>
        
        <Divider sx={{ my: 4 }} />
        
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom color="primary.main">
            <SecurityIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Privacy & Ethics
          </Typography>
          <Typography variant="body1" paragraph>
            Your privacy is our priority. Companion.AI is designed with the following privacy principles:
          </Typography>
          
          <Box sx={{ bgcolor: 'background.default', p: 3, borderRadius: 2, mb: 3 }}>
            <Typography variant="body1" paragraph>
              <strong>Local Storage Only:</strong> Your conversations are stored only on your device, not on our servers.
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>No Account Required:</strong> Use the service without creating an account or providing personal information.
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Transparent AI Use:</strong> We're clear about how AI is used and its limitations.
            </Typography>
            <Typography variant="body1">
              <strong>Ethical Boundaries:</strong> Our AI is designed to redirect to professional resources for serious mental health concerns.
            </Typography>
          </Box>
          
          <Typography variant="body2" color="text.secondary">
            While we prioritize privacy, please remember that no technology is 100% secure. 
            Be mindful of sharing sensitive personal information.
          </Typography>
        </Box>
        
        <Divider sx={{ my: 4 }} />
        
        <Box>
          <Typography variant="h5" component="h2" gutterBottom color="primary.main">
            <CodeIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Technology
          </Typography>
          <Typography variant="body1" paragraph>
            Companion.AI is built using modern technologies that enable natural, empathetic conversations:
          </Typography>
          
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, mb: 3 }}>
            <Paper elevation={1} sx={{ p: 2, flex: 1, borderRadius: 2 }}>
              <Typography variant="subtitle1" gutterBottom fontWeight={500}>
                Frontend
              </Typography>
              <Typography variant="body2">
                React.js with Material UI and Framer Motion for smooth, accessible user interfaces.
              </Typography>
            </Paper>
            
            <Paper elevation={1} sx={{ p: 2, flex: 1, borderRadius: 2 }}>
              <Typography variant="subtitle1" gutterBottom fontWeight={500}>
                Backend
              </Typography>
              <Typography variant="body2">
                Python with FastAPI for efficient, type-safe API endpoints.
              </Typography>
            </Paper>
            
            <Paper elevation={1} sx={{ p: 2, flex: 1, borderRadius: 2 }}>
              <Typography variant="subtitle1" gutterBottom fontWeight={500}>
                AI/NLP
              </Typography>
              <Typography variant="body2">
                OpenAI GPT-4 for natural language understanding and EmotionBERT for emotion detection.
              </Typography>
            </Paper>
          </Box>
          
          <Typography variant="body2" color="text.secondary">
            Our technology stack is continuously evolving to provide the best possible experience.
          </Typography>
        </Box>
      </Paper>
      
      {/* Disclaimer */}
      <Paper 
        elevation={1} 
        sx={{ 
          p: 3, 
          borderRadius: 2,
          bgcolor: 'background.paper',
          mt: 4,
          borderLeft: '4px solid #f44336'
        }}
      >
        <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 500 }}>
          Important Disclaimer
        </Typography>
        <Typography variant="body2" paragraph>
          Companion.AI is not a substitute for professional mental health services. It does not provide medical advice, diagnosis, or treatment.
        </Typography>
        <Typography variant="body2">
          If you're experiencing a mental health crisis or have thoughts of harming yourself or others, please contact a crisis hotline or seek professional help immediately.
        </Typography>
      </Paper>
      
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 6 }}>
        <Button 
          variant="contained" 
          color="primary" 
          component={RouterLink} 
          to="/chat"
          sx={{ borderRadius: 30, px: 3 }}
        >
          Try Companion.AI
        </Button>
        <Button 
          variant="outlined" 
          color="primary" 
          component={RouterLink} 
          to="/resources"
          sx={{ borderRadius: 30, px: 3 }}
        >
          View Resources
        </Button>
      </Box>
    </Container>
  );
};

export default About;