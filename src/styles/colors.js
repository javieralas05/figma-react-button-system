// Importamos los estilos de color desde el archivo JSON
import colorStylesRaw from '../../colorStyles.json';

// Parseamos el JSON si es necesario
const colorStyles = typeof colorStylesRaw === 'string' ? JSON.parse(colorStylesRaw) : colorStylesRaw;

// Extraemos las variables de color
const foundations = colorStyles["01_foundations"]["mode_1"];
const tokens = {
  light: colorStyles["02_tokens"]["light"],
  dark: colorStyles["02_tokens"]["dark"]
};
const themes = colorStyles["03_theme"];

// Exportamos las variables de color
export const colors = {
  foundations,
  tokens,
  themes
};

// Creamos variables CSS para usar en toda la aplicación
export const createColorVariables = (mode = 'light') => {
  const currentTokens = tokens[mode];
  
  return `
    :root {
      /* Foundations */
      ${Object.entries(foundations).map(([key, value]) => `--color-foundation-${key}: ${value};`).join('\n      ')}
      
      /* Tokens */
      ${Object.entries(currentTokens).map(([key, value]) => `--color-token-${key}: ${value};`).join('\n      ')}
      
      /* Themes */
      ${Object.entries(themes).map(([themeName, themeValues]) => 
        Object.entries(themeValues).map(([key, value]) => 
          `--color-theme-${themeName}-${key}: ${value};`
        ).join('\n      ')
      ).join('\n      ')}
    }
  `;
};

export default colors;