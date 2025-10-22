// SwasthVedha Design System Utilities
// Ayurveda-themed design constants and helper functions

export const ayurvedaColors = {
  // Primary palette
  primary: {
    sage: '#9caf88',
    moss: '#6b8e23', 
    forest: '#2d5016',
    bark: '#8b7355',
    clay: '#c8956d'
  },
  
  // Neon accents
  neon: {
    green: '#00ff88',
    emerald: '#10ffaa',
    mint: '#4fffaa'
  },
  
  // Feature gradients aligned with Ayurveda theme
  gradients: {
    sage: 'from-[#9caf88] to-[#6b8e23]',
    forest: 'from-[#6b8e23] to-[#2d5016]',
    earth: 'from-[#8b7355] to-[#c8956d]',
    neon: 'from-[#00ff88] to-[#10ffaa]',
    healing: 'from-[#9caf88] to-[#00ff88]',
    wellness: 'from-[#6b8e23] to-[#9caf88]'
  }
};

export const featureColorMappings = {
  scan: {
    color: ayurvedaColors.gradients.neon,
    bgColor: 'from-[#00ff88]/20 to-[#10ffaa]/20'
  },
  upload: {
    color: ayurvedaColors.gradients.sage,
    bgColor: 'from-[#9caf88]/20 to-[#6b8e23]/20'
  },
  tracker: {
    color: ayurvedaColors.gradients.healing,
    bgColor: 'from-[#9caf88]/20 to-[#00ff88]/20'
  },
  marketplace: {
    color: ayurvedaColors.gradients.earth,
    bgColor: 'from-[#8b7355]/20 to-[#c8956d]/20'
  },
  forum: {
    color: ayurvedaColors.gradients.wellness,
    bgColor: 'from-[#6b8e23]/20 to-[#9caf88]/20'
  },
  knowledge: {
    color: ayurvedaColors.gradients.forest,
    bgColor: 'from-[#6b8e23]/20 to-[#2d5016]/20'
  }
};

export const glassmorphicStyles = {
  card: 'ayur-glass-card',
  sidebar: 'ayur-glass-sidebar',
  modal: 'ayur-glass rounded-xl',
  button: 'ayur-glass-card hover:ayur-neon-glow transition-all duration-300',
  input: 'ayur-glass-card border-0 bg-transparent'
};

export const animationClasses = {
  floating: 'ayur-float',
  pulseNeon: 'ayur-pulse-neon',
  neonGlow: 'ayur-neon-glow',
  neonText: 'ayur-neon-text'
};

// Helper function to get consistent Ayurveda-themed colors for features
export function getFeatureColors(featureType: keyof typeof featureColorMappings) {
  return featureColorMappings[featureType] || featureColorMappings.scan;
}

// Helper function to create glass effect classes
export function createGlassEffect(variant: 'card' | 'sidebar' | 'modal' | 'button' | 'input' = 'card') {
  return glassmorphicStyles[variant];
}

// Ayurveda-themed background patterns
export const backgroundPatterns = {
  landing: 'ayur-gradient',
  dashboard: 'bg-background',
  modal: 'ayur-glass'
};

// Consistent spacing for Ayurveda theme
export const ayurvedaSpacing = {
  section: 'py-16 px-4',
  container: 'max-w-7xl mx-auto',
  card: 'p-6',
  button: 'px-6 py-3'
};