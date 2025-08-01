import React, { useState, useRef, useEffect } from 'react';
import { Box, TextField, Button, Typography, Paper, Avatar, IconButton, Chip, Menu, MenuItem, Tooltip, CircularProgress } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import DeleteIcon from '@mui/icons-material/Delete';
import SettingsIcon from '@mui/icons-material/Settings';
import PersonIcon from '@mui/icons-material/Person';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import { motion, AnimatePresence } from 'framer-motion';

// Import context
import { useChat } from '../context/ChatContext';

// Helper function to format timestamps
const formatTimestamp = (timestamp) => {
  if (!timestamp) return '';
  
  try {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch (err) {
    console.error('Error formatting timestamp:', err);
    return '';
  }
};

const ChatInterface = () => {
  const { 
    messages, 
    isLoading, 
    error, 
    currentEmotion,
    selectedPersona,
    availablePersonas,
    sendMessage, 
    clearChat,
    changePersona
  } = useChat();
  
  const [inputValue, setInputValue] = useState('');
  const [settingsAnchorEl, setSettingsAnchorEl] = useState(null);
  const [personaAnchorEl, setPersonaAnchorEl] = useState(null);
  const messagesEndRef = useRef(null);
  
  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      sendMessage(inputValue);
      setInputValue('');
    }
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSubmit(e);
    }
  };
  
  const handleSettingsClick = (event) => {
    setSettingsAnchorEl(event.currentTarget);
  };
  
  const handleSettingsClose = () => {
    setSettingsAnchorEl(null);
  };
  
  const handlePersonaClick = (event) => {
    setPersonaAnchorEl(event.currentTarget);
  };
  
  const handlePersonaClose = () => {
    setPersonaAnchorEl(null);
  };
  
  const handlePersonaChange = (persona) => {
    changePersona(persona);
    handlePersonaClose();
  };
  
  const handleClearChat = () => {
    clearChat();
    handleSettingsClose();
  };
  
  // Get emotion color based on detected emotion
  const getEmotionColor = (emotion) => {
    const emotionColors = {
      joy: '#4caf50',
      sadness: '#2196f3',
      anger: '#f44336',
      fear: '#ff9800',
      surprise: '#9c27b0',
      disgust: '#795548',
      neutral: '#9e9e9e'
    };
    
    return emotionColors[emotion?.toLowerCase()] || emotionColors.neutral;
  };
  
  return (
    <Box className="chat-container" component={Paper} elevation={3}>
      {/* Chat header */}
      <Box sx={{ 
        p: 2, 
        borderBottom: 1, 
        borderColor: 'divider',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ bgcolor: 'primary.main', mr: 1 }}>
            <SmartToyIcon />
          </Avatar>
          <Box>
            <Typography variant="h6" component="div">
              Companion.AI
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>
                Current mode:
              </Typography>
              <Chip 
                label={selectedPersona} 
                size="small" 
                color="primary" 
                onClick={handlePersonaClick}
                sx={{ cursor: 'pointer' }}
              />
              <Menu
                anchorEl={personaAnchorEl}
                open={Boolean(personaAnchorEl)}
                onClose={handlePersonaClose}
              >
                {availablePersonas.map((persona) => (
                  <MenuItem 
                    key={persona} 
                    onClick={() => handlePersonaChange(persona)}
                    selected={persona === selectedPersona}
                  >
                    {persona}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Box>
        </Box>
        
        <IconButton onClick={handleSettingsClick}>
          <SettingsIcon />
        </IconButton>
        <Menu
          anchorEl={settingsAnchorEl}
          open={Boolean(settingsAnchorEl)}
          onClose={handleSettingsClose}
        >
          <MenuItem onClick={handleClearChat}>
            <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
            Clear conversation
          </MenuItem>
        </Menu>
      </Box>
      
      {/* Messages area */}
      <Box className="messages-container" sx={{ 
        display: 'flex', 
        flexDirection: 'column',
        p: 2,
        overflowY: 'auto',
        flexGrow: 1,
        bgcolor: 'background.default'
      }}>
        {messages.length === 0 ? (
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '100%',
            opacity: 0.7
          }}>
            <SmartToyIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Welcome to Companion.AI
            </Typography>
            <Typography variant="body2" color="text.secondary" align="center" sx={{ maxWidth: 400 }}>
              I'm here to listen and support you. Feel free to share what's on your mind, and we can talk through it together.
            </Typography>
          </Box>
        ) : (
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Box sx={{ 
                  display: 'flex',
                  flexDirection: message.role === 'user' ? 'row-reverse' : 'row',
                  mb: 2,
                  alignItems: 'flex-start'
                }}>
                  <Avatar 
                    sx={{ 
                      bgcolor: message.role === 'user' ? 'secondary.main' : 'primary.main',
                      ml: message.role === 'user' ? 1 : 0,
                      mr: message.role === 'user' ? 0 : 1
                    }}
                  >
                    {message.role === 'user' ? <PersonIcon /> : <SmartToyIcon />}
                  </Avatar>
                  
                  <Paper 
                    elevation={1} 
                    sx={{
                      p: 2,
                      maxWidth: '70%',
                      borderRadius: 2,
                      bgcolor: message.role === 'user' ? 'secondary.light' : 'background.paper',
                      borderLeft: message.role === 'assistant' && currentEmotion ? 
                        `4px solid ${getEmotionColor(currentEmotion)}` : 'none',
                    }}
                  >
                    <Typography variant="body1" component="div" sx={{ whiteSpace: 'pre-wrap' }}>
                      {message.content}
                    </Typography>
                    {message.timestamp && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1, textAlign: 'right' }}>
                        {formatTimestamp(message.timestamp)}
                      </Typography>
                    )}
                  </Paper>
                </Box>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
        
        {/* Loading indicator */}
        {isLoading && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, mb: 1 }}>
            <Paper 
              elevation={1} 
              sx={{ 
                p: 2, 
                borderRadius: 2,
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              <CircularProgress size={20} sx={{ mr: 2 }} />
              <Typography variant="body2">Thinking...</Typography>
            </Paper>
          </Box>
        )}
        
        {/* Error message */}
        {error && (
          <Box sx={{ mt: 1, mb: 1 }}>
            <Paper 
              elevation={1} 
              sx={{ 
                p: 2, 
                borderRadius: 2,
                bgcolor: '#ffebee',
                color: '#c62828'
              }}
            >
              <Typography variant="body2">{error}</Typography>
            </Paper>
          </Box>
        )}
        
        {/* Invisible element to scroll to */}
        <div ref={messagesEndRef} />
      </Box>
      
      {/* Input area */}
      <Box 
        component="form" 
        onSubmit={handleSubmit}
        sx={{ 
          p: 2, 
          borderTop: 1, 
          borderColor: 'divider',
          bgcolor: 'background.paper'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <TextField
            fullWidth
            placeholder="Type your message here..."
            variant="outlined"
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            multiline
            maxRows={4}
            disabled={isLoading}
            sx={{ mr: 1 }}
          />
          <Tooltip title="Send message">
            <span>
              <IconButton 
                color="primary" 
                type="submit" 
                disabled={!inputValue.trim() || isLoading}
                sx={{ 
                  p: '10px',
                  bgcolor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'primary.dark',
                  },
                  '&.Mui-disabled': {
                    bgcolor: 'action.disabledBackground',
                    color: 'action.disabled',
                  }
                }}
              >
                <SendIcon />
              </IconButton>
            </span>
          </Tooltip>
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          Companion.AI is not a substitute for professional mental health services.
        </Typography>
      </Box>
    </Box>
  );
};

export default ChatInterface;