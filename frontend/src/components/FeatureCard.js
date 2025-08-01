import React from 'react';
import { motion } from 'framer-motion';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box,
  useTheme
} from '@mui/material';
import { slideUp } from '../utils/animations';

const FeatureCard = ({ title, description, icon, delay = 0 }) => {
  const theme = useTheme();
  
  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: delay * 0.2 }}
      whileHover={{ y: -5 }}
    >
      <Card 
        elevation={0}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 3,
          overflow: 'hidden',
          backgroundColor: theme.palette.mode === 'dark' 
            ? 'rgba(66, 66, 66, 0.6)' 
            : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${theme.palette.divider}`,
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            boxShadow: theme.palette.mode === 'dark'
              ? '0 8px 24px rgba(0, 0, 0, 0.4)'
              : '0 8px 24px rgba(0, 0, 0, 0.1)',
            borderColor: theme.palette.primary.main,
          },
        }}
      >
        <CardContent sx={{ flexGrow: 1, p: 3 }}>
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'center',
              mb: 2,
              color: theme.palette.primary.main
            }}
          >
            {icon}
          </Box>
          
          <Typography 
            variant="h6" 
            component="h3" 
            align="center"
            gutterBottom
            sx={{ 
              fontWeight: 600,
              mb: 1.5
            }}
          >
            {title}
          </Typography>
          
          <Typography 
            variant="body2" 
            color="textSecondary" 
            align="center"
          >
            {description}
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default FeatureCard;