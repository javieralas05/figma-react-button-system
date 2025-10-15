// Spacing variables from Figma design system
export const SPACING = {
  0: '0px',
  2: '2px',
  4: '4px',
  6: '6px',
  8: '8px',
  10: '10px',
  12: '12px',
  14: '14px',
  16: '16px',
  24: '24px',
  48: '48px'
};

// CSS Custom Properties for spacing
export const generateSpacingCSS = () => {
  return Object.entries(SPACING)
    .map(([key, value]) => `--spacing-${key}: ${value};`)
    .join('\n  ');
};

// Helper function to get spacing value
export const getSpacing = (size) => {
  return SPACING[size] || SPACING[0];
};

// Common spacing combinations for components
export const COMPONENT_SPACING = {
  button: {
    // Padding configurations based on icon presence and position
    textOnly: {
      // Solo texto: spacing-14 en los lados
      padding: `${SPACING[10]} ${SPACING[14]}`
    },
    withIconLeft: {
      // Icono a la izquierda: 10px arriba, 16px derecha, 10px abajo, 10px izquierda
      padding: `${SPACING[10]} ${SPACING[16]} ${SPACING[10]} ${SPACING[10]}`,
      gap: SPACING[4]
    },
    withIconRight: {
      // Icono a la derecha: 10px arriba, 10px derecha, 10px abajo, 16px izquierda
      padding: `${SPACING[10]} ${SPACING[10]} ${SPACING[10]} ${SPACING[16]}`,
      gap: SPACING[4]
    },
    // Configuraciones legacy para compatibilidad
    small: {
      padding: `${SPACING[8]} ${SPACING[16]}`,
      gap: SPACING[8]
    },
    medium: {
      padding: `${SPACING[12]} ${SPACING[24]}`,
      gap: SPACING[8]
    },
    large: {
      padding: `${SPACING[16]} ${SPACING[32]}`,
      gap: SPACING[8]
    }
  },
  icon: {
    margin: SPACING[8]
  },
  container: {
    padding: SPACING[48],
    gap: SPACING[16]
  },
  section: {
    marginBottom: SPACING[48],
    gap: SPACING[16]
  }
};