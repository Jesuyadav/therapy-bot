import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, IconButton, Box, useMediaQuery, Menu, MenuItem, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { useTheme as useMuiTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { motion } from 'framer-motion';

// Import custom theme hook
import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const location = useLocation();
  const muiTheme = useMuiTheme();
  const { darkMode, toggleDarkMode } = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  
  const [mobileMenuAnchor, setMobileMenuAnchor] = React.useState(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  
  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };
  
  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };
  
  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };
  
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Chat', path: '/chat' },
    { name: 'Resources', path: '/resources' },
    { name: 'About', path: '/about' },
  ];
  
  const isActive = (path) => {
    return location.pathname === path;
  };
  
  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMenuAnchor}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      keepMounted
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      open={Boolean(mobileMenuAnchor)}
      onClose={handleMobileMenuClose}
    >
      {navItems.map((item) => (
        <MenuItem 
          key={item.name} 
          component={Link} 
          to={item.path}
          onClick={handleMobileMenuClose}
          selected={isActive(item.path)}
        >
          <ListItemText primary={item.name} />
        </MenuItem>
      ))}
      <MenuItem onClick={toggleDarkMode}>
        <ListItemText primary={darkMode ? 'Light Mode' : 'Dark Mode'} />
      </MenuItem>
    </Menu>
  );
  
  const renderDrawer = (
    <Drawer
      variant="temporary"
      open={drawerOpen}
      onClose={handleDrawerToggle}
      ModalProps={{ keepMounted: true }}
    >
      <Box sx={{ width: 250 }} role="presentation" onClick={handleDrawerToggle}>
        <List>
          {navItems.map((item) => (
            <ListItem 
              button 
              key={item.name} 
              component={Link} 
              to={item.path}
              selected={isActive(item.path)}
              sx={{
                backgroundColor: isActive(item.path) ? 'rgba(106, 140, 175, 0.1)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(106, 140, 175, 0.2)',
                },
              }}
            >
              <ListItemText primary={item.name} />
            </ListItem>
          ))}
          <ListItem button onClick={toggleDarkMode}>
            <ListItemText primary={darkMode ? 'Light Mode' : 'Dark Mode'} />
            {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
  
  return (
    <>
      <AppBar position="sticky" color="default" elevation={1}>
        <Toolbar>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Typography 
              variant="h6" 
              component={Link} 
              to="/"
              sx={{ 
                textDecoration: 'none', 
                color: 'inherit',
                display: 'flex',
                alignItems: 'center',
                fontWeight: 500,
              }}
            >
              <span role="img" aria-label="heart" style={{ marginRight: '8px', fontSize: '1.2rem' }}>💙</span>
              Companion.AI
            </Typography>
          </motion.div>
          
          <Box sx={{ flexGrow: 1 }} />
          
          {isMobile ? (
            <>
              <IconButton
                edge="end"
                color="inherit"
                aria-label="toggle dark mode"
                onClick={toggleDarkMode}
                sx={{ mr: 1 }}
              >
                {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
              <IconButton
                edge="end"
                color="inherit"
                aria-label="menu"
                onClick={handleDrawerToggle}
              >
                <MenuIcon />
              </IconButton>
              {renderDrawer}
            </>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {navItems.map((item) => (
                <Button
                  key={item.name}
                  component={Link}
                  to={item.path}
                  color="inherit"
                  sx={{
                    mx: 1,
                    position: 'relative',
                    '&::after': isActive(item.path) ? {
                      content: '""',
                      position: 'absolute',
                      bottom: '0',
                      left: '0',
                      width: '100%',
                      height: '3px',
                      backgroundColor: 'primary.main',
                      borderRadius: '3px 3px 0 0',
                    } : {},
                  }}
                >
                  {item.name}
                </Button>
              ))}
              <IconButton
                color="inherit"
                onClick={toggleDarkMode}
                aria-label="toggle dark mode"
                sx={{ ml: 1 }}
              >
                {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </AppBar>
    </>
  );
};

export default Header;