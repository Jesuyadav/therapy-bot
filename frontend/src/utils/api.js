import axios from 'axios';

// Create an axios instance with default config
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// API functions for chat operations
export const sendMessage = async (messages, persona) => {
  try {
    const response = await api.post('/chat', { messages, persona });
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

// API functions for getting personas
export const getPersonas = async () => {
  try {
    const response = await api.get('/personas');
    return response.data.personas;
  } catch (error) {
    console.error('Error fetching personas:', error);
    // Return default personas if API call fails
    return ['Gentle Listener', 'Motivational Coach', 'Mindfulness Guide', 'Cognitive Behavioral Therapist'];
  }
};

// API functions for getting resources
export const getResources = async () => {
  try {
    const response = await api.get('/resources');
    return response.data;
  } catch (error) {
    console.error('Error fetching resources:', error);
    // Return default resources if API call fails
    return {
      crisis_resources: [
        {
          name: 'National Suicide Prevention Lifeline',
          description: '24/7, free and confidential support for people in distress',
          contact: '1-800-273-8255',
          url: 'https://suicidepreventionlifeline.org/'
        },
        {
          name: 'Crisis Text Line',
          description: 'Text HOME to 741741 to connect with a Crisis Counselor',
          contact: 'Text HOME to 741741',
          url: 'https://www.crisistextline.org/'
        }
      ],
      general_resources: [
        {
          name: 'National Alliance on Mental Illness (NAMI)',
          description: 'The nation\'s largest grassroots mental health organization',
          url: 'https://www.nami.org/'
        },
        {
          name: 'Mental Health America',
          description: 'Promoting mental health for all Americans',
          url: 'https://www.mhanational.org/'
        }
      ]
    };
  }
};

export default api;