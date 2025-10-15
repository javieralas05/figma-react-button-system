import { createGlobalStyle } from 'styled-components';
import { createColorVariables } from './colors';
import { createTypographyVariables } from './typography';

const GlobalStyles = createGlobalStyle`
  ${createColorVariables('light')}
  ${createTypographyVariables()}
  
  body {
    margin: 0;
    padding: 0;
    font-family: var(--typography-paragraph_medium-font-family), -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: var(--color-token-bg_white_0);
    color: var(--color-token-text_strong_950);
  }
  
  code {
    font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
      monospace;
  }
`;

export default GlobalStyles;