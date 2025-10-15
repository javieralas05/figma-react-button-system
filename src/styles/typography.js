// Importamos los estilos de texto desde el archivo JSON
import textStylesRaw from '../textStyles.json';

// Extraemos las variables de texto
const textStyles = textStylesRaw.textStyles;

// Creamos un objeto con los estilos de texto
export const typography = textStyles.reduce((styles, style) => {
  const { name, fontFamily, fontWeight, fontSize, letterSpacing, textCase } = style;
  const key = name.replace('/', '_').toLowerCase();
  
  styles[key] = {
    fontFamily,
    fontWeight,
    fontSize: `${fontSize}px`,
    letterSpacing: `${letterSpacing.value}%`,
    textTransform: textCase === 'UPPER' ? 'uppercase' : 'none'
  };
  
  return styles;
}, {});

// Variables específicas para componentes de botón basadas en Figma
export const BUTTON_TYPOGRAPHY = {
  // Basado en Label/Small de Figma: Inter, 500, 14px, -0.6% letter-spacing
  default: {
    fontFamily: 'Inter',
    fontWeight: '500',
    fontSize: '14px',
    letterSpacing: '-0.6%',
    textTransform: 'none',
    lineHeight: '1.4285714285714286em'
  },
  small: {
    fontFamily: 'Inter',
    fontWeight: '500',
    fontSize: '12px',
    letterSpacing: '-0.5%',
    textTransform: 'none',
    lineHeight: '1.33em'
  },
  large: {
    fontFamily: 'Inter',
    fontWeight: '500',
    fontSize: '16px',
    letterSpacing: '-0.7%',
    textTransform: 'none',
    lineHeight: '1.5em'
  }
};

// Mapeo de componentes a estilos de tipografía
export const COMPONENT_TYPOGRAPHY = {
  button: {
    small: BUTTON_TYPOGRAPHY.small,
    medium: BUTTON_TYPOGRAPHY.default,
    large: BUTTON_TYPOGRAPHY.large
  },
  formLabel: typography.label_medium || BUTTON_TYPOGRAPHY.default,
  badge: typography.label_small || BUTTON_TYPOGRAPHY.small,
  tab: BUTTON_TYPOGRAPHY.default
};

// Función para obtener tipografía por clave
export const getTypography = (key) => {
  const keys = key.split('.');
  let result = COMPONENT_TYPOGRAPHY;
  
  for (const k of keys) {
    result = result[k];
    if (!result) return BUTTON_TYPOGRAPHY.default;
  }
  
  return result;
};

// Creamos variables CSS para usar en toda la aplicación
export const createTypographyVariables = () => {
  return `
    :root {
      ${Object.entries(typography).map(([key, value]) => `
      /* ${key} */
      --typography-${key}-font-family: ${value.fontFamily};
      --typography-${key}-font-weight: ${value.fontWeight};
      --typography-${key}-font-size: ${value.fontSize};
      --typography-${key}-letter-spacing: ${value.letterSpacing};
      --typography-${key}-text-transform: ${value.textTransform};
      `).join('\n      ')}
      
      /* Button Typography Variables */
      ${Object.entries(BUTTON_TYPOGRAPHY).map(([size, value]) => `
      /* Button ${size} */
      --button-typography-${size}-font-family: ${value.fontFamily};
      --button-typography-${size}-font-weight: ${value.fontWeight};
      --button-typography-${size}-font-size: ${value.fontSize};
      --button-typography-${size}-letter-spacing: ${value.letterSpacing};
      --button-typography-${size}-text-transform: ${value.textTransform};
      --button-typography-${size}-line-height: ${value.lineHeight};
      `).join('\n      ')}
    }
  `;
};

export default typography;