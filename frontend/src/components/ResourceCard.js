import React from 'react';
import { motion } from 'framer-motion';
import { 
  Card, 
  CardContent, 
  Typography, 
  Link, 
  Box,
  Chip,
  useTheme
} from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import PhoneIcon from '@mui/icons-material/Phone';
import { scaleUp } from '../utils/animations';

const ResourceCard = ({ resource, isCrisis = false }) => {
  const theme = useTheme();
  
  return (
    <motion.div
      variants={scaleUp}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 10 }}
    >
      <Card 
        elevation={1}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 2,
          overflow: 'hidden',
          border: isCrisis 
            ? `1px solid ${theme.palette.error.main}` 
            : `1px solid ${theme.palette.divider}`,
          '&:hover': {
            boxShadow: theme.palette.mode === 'dark'
              ? '0 8px 16px rgba(0, 0, 0, 0.4)'
              : '0 8px 16px rgba(0, 0, 0, 0.1)',
          },
        }}
      >
        {isCrisis && (
          <Box 
            sx={{ 
              backgroundColor: theme.palette.error.main,
              py: 0.5,
              px: 2,
            }}
          >
            <Typography 
              variant="subtitle2" 
              sx={{ 
                color: '#fff',
                fontWeight: 'bold',
                textAlign: 'center',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
            >
              Crisis Resource
            </Typography>
          </Box>
        )}
        
        <CardContent sx={{ flexGrow: 1, p: 3 }}>
          <Typography 
            variant="h6" 
            component="h3" 
            gutterBottom
            sx={{ 
              fontWeight: 600,
              mb: 1,
              color: isCrisis 
                ? theme.palette.error.main 
                : theme.palette.primary.main
            }}
          >
            {resource.name}
          </Typography>
          
          <Typography 
            variant="body2" 
            color="textSecondary" 
            sx={{ mb: 2 }}
          >
            {resource.description}
          </Typography>
          
          {resource.contact && (
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Chip
                icon={<PhoneIcon fontSize="small" />}
                label={resource.contact}
                color="primary"
                variant="outlined"
                size="small"
                sx={{ 
                  borderRadius: '16px',
                  '& .MuiChip-label': { px: 1 },
                  fontWeight: 500
                }}
              />
            </Box>
          )}
          
          {resource.url && (
            <Link 
              href={resource.url} 
              target="_blank" 
              rel="noopener noreferrer"
              sx={{
                display: 'flex',
                alignItems: 'center',
                color: theme.palette.primary.main,
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              Visit Website
              <LaunchIcon fontSize="small" sx={{ ml: 0.5, fontSize: '0.9rem' }} />
            </Link>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ResourceCard;