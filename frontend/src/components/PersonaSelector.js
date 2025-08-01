import React from 'react';
import { motion } from 'framer-motion';
import { 
  Box, 
  Typography, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Paper,
  useTheme,
  Tooltip,
  IconButton
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import { useChatContext } from '../context/ChatContext';
import { fadeIn } from '../utils/animations';

// Persona descriptions
const personaDescriptions = {
  'Gentle Listener': 'A compassionate listener who provides emotional support and validation.',
  'Motivational Coach': 'An energetic coach who helps you set goals and stay motivated.',
  'Mindfulness Guide': 'A calm guide who helps you practice mindfulness and stay present.',
  'Cognitive Behavioral Therapist': 'A structured therapist who helps identify and change negative thought patterns.',
  'Positive Psychology Practitioner': 'A positive-focused guide who helps you build on your strengths and find joy.',
  'Solution-Focused Therapist': 'A practical therapist who helps you find solutions to specific problems.',
  'Existential Therapist': 'A philosophical therapist who helps you explore meaning and purpose in life.',
  'Supportive Friend': 'A friendly companion who offers casual support and encouragement.'
};

const PersonaSelector = () => {
  const theme = useTheme();
  const { personas, selectedPersona, changePersona } = useChatContext();

  // Handle persona change
  const handleChange = (event) => {
    changePersona(event.target.value);
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
    >
      <Paper 
        elevation={0}
        sx={{
          p: 2,
          mb: 3,
          borderRadius: 2,
          backgroundColor: theme.palette.mode === 'dark' 
            ? 'rgba(66, 66, 66, 0.6)' 
            : 'rgba(248, 248, 248, 0.9)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${theme.palette.divider}`
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 500 }}>
            Choose Your Companion
          </Typography>
          <Tooltip title="Select the type of companion you'd like to chat with. Each has a different approach to support." arrow>
            <IconButton size="small" sx={{ ml: 1 }}>
              <InfoIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
        
        <FormControl fullWidth variant="outlined" size="small">
          <InputLabel id="persona-select-label">Companion Type</InputLabel>
          <Select
            labelId="persona-select-label"
            id="persona-select"
            value={selectedPersona}
            onChange={handleChange}
            label="Companion Type"
          >
            {personas.map((persona) => (
              <MenuItem key={persona} value={persona}>
                <Tooltip title={personaDescriptions[persona] || 'A supportive companion'} placement="right" arrow>
                  <Box sx={{ width: '100%' }}>{persona}</Box>
                </Tooltip>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        
        {selectedPersona && (
          <Typography 
            variant="body2" 
            sx={{ 
              mt: 1.5, 
              color: theme.palette.text.secondary,
              fontSize: '0.85rem',
              fontStyle: 'italic'
            }}
          >
            {personaDescriptions[selectedPersona] || 'A supportive companion to chat with'}
          </Typography>
        )}
      </Paper>
    </motion.div>
  );
};

export default PersonaSelector;