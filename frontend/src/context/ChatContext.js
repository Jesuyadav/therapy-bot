import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
  // Chat state
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentEmotion, setCurrentEmotion] = useState(null);
  
  // Persona state
  const [selectedPersona, setSelectedPersona] = useState('Gentle Listener');
  const [availablePersonas, setAvailablePersonas] = useState([
    'Gentle Listener',
    'Mindful Coach',
    'Compassionate Guide',
    'Supportive Friend',
    'Calm Mentor'
  ]);
  
  // API configuration
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
  
  // Load chat history from localStorage on initial load
  useEffect(() => {
    const savedMessages = localStorage.getItem('chatMessages');
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (err) {
        console.error('Error loading saved messages:', err);
        // If there's an error parsing, start with empty messages
        localStorage.removeItem('chatMessages');
      }
    }
    
    // Load selected persona from localStorage
    const savedPersona = localStorage.getItem('selectedPersona');
    if (savedPersona) {
      setSelectedPersona(savedPersona);
    }
    
    // Fetch available personas from API
    fetchPersonas();
  }, []);
  
  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('chatMessages', JSON.stringify(messages));
    }
  }, [messages]);
  
  // Save selected persona to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('selectedPersona', selectedPersona);
  }, [selectedPersona]);
  
  // Fetch available personas from the API
  const fetchPersonas = async () => {
    try {
      const response = await axios.get(`${API_URL}/personas`);
      if (response.data && response.data.personas) {
        setAvailablePersonas(response.data.personas);
      }
    } catch (err) {
      console.error('Error fetching personas:', err);
      // Keep using the default personas if API call fails
    }
  };
  
  // Send a message to the API and get a response
  const sendMessage = async (messageText) => {
    if (!messageText.trim()) return;
    
    // Create a new user message
    const userMessage = {
      content: messageText,
      role: 'user',
      timestamp: new Date().toISOString()
    };
    
    // Add user message to state
    setMessages(prevMessages => [...prevMessages, userMessage]);
    
    // Set loading state
    setIsLoading(true);
    setError(null);
    
    try {
      // Prepare the request payload
      const payload = {
        messages: [...messages, userMessage],
        persona: selectedPersona
      };
      
      // Send the request to the API
      const response = await axios.post(`${API_URL}/chat`, payload);
      
      // Create assistant message from response
      const assistantMessage = {
        content: response.data.response,
        role: 'assistant',
        timestamp: new Date().toISOString()
      };
      
      // Update emotion state if provided
      if (response.data.emotion) {
        setCurrentEmotion(response.data.emotion);
      }
      
      // Add assistant message to state
      setMessages(prevMessages => [...prevMessages, assistantMessage]);
    } catch (err) {
      console.error('Error sending message:', err);
      setError('There was an error communicating with the assistant. Please try again.');
      
      // Add a fallback message if the API call fails
      const errorMessage = {
        content: "I'm having trouble connecting right now. Could we try again in a moment?",
        role: 'assistant',
        timestamp: new Date().toISOString(),
        isError: true
      };
      
      setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  // Clear chat history
  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem('chatMessages');
    setCurrentEmotion(null);
  };
  
  // Change the selected persona
  const changePersona = (persona) => {
    if (availablePersonas.includes(persona)) {
      setSelectedPersona(persona);
    }
  };
  
  return (
    <ChatContext.Provider value={{
      messages,
      isLoading,
      error,
      currentEmotion,
      selectedPersona,
      availablePersonas,
      sendMessage,
      clearChat,
      changePersona
    }}>
      {children}
    </ChatContext.Provider>
  );
};