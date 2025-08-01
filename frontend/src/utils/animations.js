// Animation variants for Framer Motion

// Fade in animation
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.6 }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

// Slide up animation
export const slideUp = {
  hidden: { y: 50, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { 
      type: 'spring',
      stiffness: 300,
      damping: 30,
      duration: 0.5
    }
  },
  exit: { 
    y: 50, 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

// Slide in from left
export const slideInLeft = {
  hidden: { x: -100, opacity: 0 },
  visible: { 
    x: 0, 
    opacity: 1,
    transition: { 
      type: 'spring',
      stiffness: 300,
      damping: 30,
      duration: 0.5
    }
  },
  exit: { 
    x: -100, 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

// Slide in from right
export const slideInRight = {
  hidden: { x: 100, opacity: 0 },
  visible: { 
    x: 0, 
    opacity: 1,
    transition: { 
      type: 'spring',
      stiffness: 300,
      damping: 30,
      duration: 0.5
    }
  },
  exit: { 
    x: 100, 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

// Scale up animation
export const scaleUp = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: { 
      type: 'spring',
      stiffness: 300,
      damping: 30,
      duration: 0.5
    }
  },
  exit: { 
    scale: 0.8, 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

// Staggered children animation
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  },
  exit: { 
    opacity: 0,
    transition: { 
      staggerChildren: 0.05,
      staggerDirection: -1
    }
  }
};

// Typing animation for chat messages
export const typingAnimation = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { 
      duration: 0.3
    }
  }
};

// Pulse animation for loading indicators
export const pulse = {
  hidden: { scale: 1 },
  visible: { 
    scale: [1, 1.05, 1],
    transition: { 
      repeat: Infinity,
      repeatType: 'loop',
      duration: 1.5
    }
  }
};

// Bounce animation for notifications or highlights
export const bounce = {
  hidden: { y: 0 },
  visible: { 
    y: [0, -10, 0],
    transition: { 
      repeat: 3,
      repeatType: 'loop',
      duration: 0.5
    }
  }
};

// Rotate animation
export const rotate = {
  hidden: { rotate: 0 },
  visible: { 
    rotate: 360,
    transition: { 
      repeat: Infinity,
      repeatType: 'loop',
      duration: 1.5,
      ease: 'linear'
    }
  }
};

// Export all animations as a collection
export const animations = {
  fadeIn,
  slideUp,
  slideInLeft,
  slideInRight,
  scaleUp,
  staggerContainer,
  typingAnimation,
  pulse,
  bounce,
  rotate
};

export default animations;