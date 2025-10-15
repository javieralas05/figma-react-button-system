/**
 * Border Radius Variables
 * Based on Figma Design System - AracariRevolve Design System
 * 
 * TOKENS DOCUMENTATION:
 * ===================
 * Figma Token Name → CSS Value → Use Cases
 * 
 * radius-4  → 4px   → Small badges, chips, small buttons
 * radius-6  → 6px   → Input fields, small cards, button variants
 * radius-8  → 8px   → Standard buttons, cards, containers
 * radius-10 → 10px  → Medium buttons, form elements
 * radius-12 → 12px  → Large cards, modals, containers
 * radius-16 → 16px  → Large containers, panels, sections
 * radius-20 → 20px  → Extra large containers, hero sections
 * radius-24 → 24px  → Maximum container radius, special sections
 * radius-full → 999px → Circular elements, pills, avatars
 */

// Base border radius values from Figma Design System
export const BORDER_RADIUS = {
  4: '4px',    // radius-4: Small elements (badges, chips)
  6: '6px',    // radius-6: Input fields, small cards
  8: '8px',    // radius-8: Standard buttons, cards
  10: '10px',  // radius-10: Medium buttons, form elements
  12: '12px',  // radius-12: Large cards, modals
  16: '16px',  // radius-16: Large containers, panels
  20: '20px',  // radius-20: Extra large containers
  24: '24px',  // radius-24: Maximum container radius
  full: '999px' // radius-full: Circular elements, pills
};

/**
 * Component-specific border radius combinations
 * Each component maps to specific Figma radius tokens
 * 
 * COMPONENT TOKEN MAPPING:
 * =======================
 * Component → Size → Figma Token → Value
 */
export const COMPONENT_BORDER_RADIUS = {
  // Button component radius mapping
  button: {
    small: BORDER_RADIUS[6],   // radius-6 → 6px (small buttons)
    medium: BORDER_RADIUS[8],  // radius-8 → 8px (standard buttons)
    large: BORDER_RADIUS[10]   // radius-10 → 10px (large buttons)
  },
  
  // Card component radius mapping
  card: {
    small: BORDER_RADIUS[8],   // radius-8 → 8px (small cards)
    medium: BORDER_RADIUS[12], // radius-12 → 12px (standard cards)
    large: BORDER_RADIUS[16]   // radius-16 → 16px (large cards)
  },
  
  // Input field radius mapping
  input: {
    default: BORDER_RADIUS[6], // radius-6 → 6px (standard inputs)
    large: BORDER_RADIUS[8]    // radius-8 → 8px (large inputs)
  },
  
  // Container radius mapping
  container: {
    small: BORDER_RADIUS[8],   // radius-8 → 8px (small containers)
    medium: BORDER_RADIUS[12], // radius-12 → 12px (medium containers)
    large: BORDER_RADIUS[16]   // radius-16 → 16px (large containers)
  },
  
  // Modal radius mapping
  modal: {
    default: BORDER_RADIUS[12], // radius-12 → 12px (standard modals)
    large: BORDER_RADIUS[16]    // radius-16 → 16px (large modals)
  },
  
  // Avatar radius mapping
  avatar: {
    square: BORDER_RADIUS[8],   // radius-8 → 8px (square avatars)
    rounded: BORDER_RADIUS[12], // radius-12 → 12px (rounded avatars)
    circle: BORDER_RADIUS.full  // radius-full → 999px (circular avatars)
  },
  
  // Badge radius mapping
  badge: {
    default: BORDER_RADIUS[4],  // radius-4 → 4px (standard badges)
    pill: BORDER_RADIUS.full    // radius-full → 999px (pill badges)
  }
};

/**
 * Generate CSS custom properties for border radius
 * @returns {string} CSS custom properties
 */
export const generateBorderRadiusCSS = () => {
  const cssVars = Object.entries(BORDER_RADIUS)
    .map(([key, value]) => `  --border-radius-${key}: ${value};`)
    .join('\n');
  
  return `:root {\n${cssVars}\n}`;
};

/**
 * Get border radius value by key
 * @param {string|number} key - The border radius key
 * @returns {string} The border radius value
 */
export const getBorderRadius = (key) => {
  return BORDER_RADIUS[key] || BORDER_RADIUS[8]; // Default to 8px
};

// Export default for convenience
export default BORDER_RADIUS;