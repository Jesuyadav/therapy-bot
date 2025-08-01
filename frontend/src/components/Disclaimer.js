import React from 'react';
import { motion } from 'framer-motion';
import { 
  Box, 
  Typography, 
  Paper, 
  useTheme,
  Link
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { fadeIn } from '../utils/animations';

const Disclaimer = ({ condensed = false }) => {
  const theme = useTheme();
  
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      style={{ width: '100%' }}
    >
      <Paper 
        elevation={0}
        sx={{
          p: condensed ? 2 : 3,
          borderRadius: 2,
          backgroundColor: theme.palette.mode === 'dark' 
            ? 'rgba(66, 66, 66, 0.6)' 
            : 'rgba(248, 248, 248, 0.9)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${theme.palette.divider}`,
          mb: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: condensed ? 1 : 2 }}>
          <InfoOutlinedIcon 
            color="primary" 
            sx={{ mr: 1.5, mt: 0.3 }} 
          />
          <Typography 
            variant={condensed ? "subtitle1" : "h6"} 
            component="h2"
            sx={{ fontWeight: 600 }}
          >
            Important Disclaimer
          </Typography>
        </Box>
        
        <Typography variant={condensed ? "body2" : "body1"} paragraph sx={{ mb: condensed ? 1 : 2 }}>
          Companion.AI is designed to provide supportive conversation and is not a substitute for professional mental health treatment. 
          This application does not provide medical advice, diagnosis, or treatment.
        </Typography>
        
        {!condensed && (
          <>
            <Typography variant="body1" paragraph>
              If you're experiencing a mental health emergency or having thoughts of harming yourself or others, 
              please contact emergency services immediately (such as 911 in the US) or use one of the crisis resources below:
            </Typography>
            
            <Box component="ul" sx={{ pl: 2 }}>
              <Box component="li" sx={{ mb: 1 }}>
                <Typography variant="body1">
                  <strong>National Suicide Prevention Lifeline:</strong>{' '}
                  <Link href="tel:1-800-273-8255" underline="hover">1-800-273-8255</Link>
                </Typography>
              </Box>
              <Box component="li">
                <Typography variant="body1">
                  <strong>Crisis Text Line:</strong> Text HOME to <Link href="sms:741741" underline="hover">741741</Link>
                </Typography>
              </Box>
            </Box>
          </>
        )}
        
        <Typography variant={condensed ? "body2" : "body1"} sx={{ mt: condensed ? 0 : 2, fontStyle: 'italic' }}>
          Always consult with qualified mental health professionals for personalized advice and treatment options.
        </Typography>
      </Paper>
    </motion.div>
  );
};

export default Disclaimer;