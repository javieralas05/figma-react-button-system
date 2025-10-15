import React from 'react';
import styled from 'styled-components';

// Import color, spacing, border radius and typography variables
import { COLORS } from '../styles/colors';
import { COMPONENT_SPACING, SPACING } from '../styles/spacing';
import { COMPONENT_BORDER_RADIUS } from '../styles/borderRadius';
import { BUTTON_TYPOGRAPHY, getTypography } from '../styles/typography';

// Helper function to get button padding based on icon presence and position
const getButtonPadding = (hasIcon, iconPosition) => {
  if (!hasIcon) {
    return COMPONENT_SPACING.button.textOnly.padding;
  }
  
  if (iconPosition === 'left') {
    return COMPONENT_SPACING.button.withIconLeft.padding;
  }
  
  if (iconPosition === 'right') {
    return COMPONENT_SPACING.button.withIconRight.padding;
  }
  
  // Fallback to text only
  return COMPONENT_SPACING.button.textOnly.padding;
};

// Helper function to get button gap based on icon presence
const getButtonGap = (hasIcon, iconPosition) => {
  if (!hasIcon) {
    return '0'; // No gap needed for text-only buttons
  }
  
  if (iconPosition === 'left') {
    return COMPONENT_SPACING.button.withIconLeft.gap;
  }
  
  if (iconPosition === 'right') {
    return COMPONENT_SPACING.button.withIconRight.gap;
  }
  
  // Fallback
  return SPACING[4];
};

// Button sizes configuration basado en Figma
const SIZES = {
  small: { 
    padding: COMPONENT_SPACING.button.small.padding,
    borderRadius: COMPONENT_BORDER_RADIUS.button.small,
    fontSize: 'var(--button-typography-small-font-size)',
    fontFamily: 'var(--button-typography-small-font-family)',
    fontWeight: 'var(--button-typography-small-font-weight)',
    letterSpacing: 'var(--button-typography-small-letter-spacing)',
    lineHeight: 'var(--button-typography-small-line-height)'
  },
  medium: { 
    padding: COMPONENT_SPACING.button.medium.padding,
    borderRadius: COMPONENT_BORDER_RADIUS.button.medium,
    fontSize: 'var(--button-typography-default-font-size)',
    fontFamily: 'var(--button-typography-default-font-family)',
    fontWeight: 'var(--button-typography-default-font-weight)',
    letterSpacing: 'var(--button-typography-default-letter-spacing)',
    lineHeight: 'var(--button-typography-default-line-height)',
    gap: COMPONENT_SPACING.button.medium.gap
  },
  large: { 
    padding: COMPONENT_SPACING.button.large.padding,
    borderRadius: COMPONENT_BORDER_RADIUS.button.large,
    fontSize: 'var(--button-typography-large-font-size)',
    fontFamily: 'var(--button-typography-large-font-family)',
    fontWeight: 'var(--button-typography-large-font-weight)',
    letterSpacing: 'var(--button-typography-large-letter-spacing)',
    lineHeight: 'var(--button-typography-large-line-height)'
  }
};

// Definimos las diferentes variantes del botón basadas en Figma
const VARIANTS = {
  // Primary Type con Style Lighter (basado en Figma: rgba(71, 108, 255, 0.1) background, #335CFF text)
  primary: {
    background: 'var(--color-theme-blue-primary_base)',
    color: 'white',
    hoverBackground: 'var(--color-theme-blue-primary_darker)',
    border: 'none',
  },
  primaryLighter: {
    // Basado en Figma: Type=Primary, Style=Lighter
    background: 'rgba(71, 108, 255, 0.1)', // fill_TSYSFC de Figma
    color: '#335CFF', // fill_6F8SYA de Figma
    hoverBackground: 'rgba(71, 108, 255, 0.2)',
    border: 'none',
  },
  secondary: {
    background: 'transparent',
    color: 'var(--color-theme-blue-primary_base)',
    hoverBackground: 'var(--color-theme-blue-primary_alpha_10)',
    border: '1px solid var(--color-theme-blue-primary_base)',
  },
  tertiary: {
    background: 'transparent',
    color: 'var(--color-theme-blue-primary_base)',
    hoverBackground: 'var(--color-theme-blue-primary_alpha_10)',
    border: 'none',
  },
  danger: {
    background: 'var(--color-token-state_error_base)',
    color: 'white',
    hoverBackground: 'var(--color-token-state_error_dark)',
    border: 'none',
  },
};

const StyledButton = styled.button`
  /* Base styles - Basado en Figma layout */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  
  /* Typography styles - Usando variables de botón de Figma */
  font-family: ${props => SIZES[props.size].fontFamily};
  font-weight: ${props => SIZES[props.size].fontWeight};
  font-size: ${props => SIZES[props.size].fontSize};
  letter-spacing: ${props => SIZES[props.size].letterSpacing};
  line-height: ${props => SIZES[props.size].lineHeight};
  
  /* Size styles - Basado en Figma (padding: 10px, gap: 4px para medium) */
  padding: ${props => getButtonPadding(props.hasIcon, props.iconPosition)};
  border-radius: ${props => SIZES[props.size].borderRadius};
  gap: ${props => getButtonGap(props.hasIcon, props.iconPosition)};
  
  /* Variant styles */
  background-color: ${props => VARIANTS[props.variant].background};
  color: ${props => VARIANTS[props.variant].color};
  border: ${props => VARIANTS[props.variant].border};
  
  /* Hover state */
  &:hover {
    background-color: ${props => VARIANTS[props.variant].hoverBackground};
  }
  
  /* Disabled state */
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  /* Icon spacing - Usando gap en lugar de margin para consistencia con Figma */
  svg {
    width: 20px; /* Basado en Figma: width: 20, height: 20 */
    height: 20px;
    flex-shrink: 0;
  }
`;

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  icon = null,
  iconPosition = 'left',
  disabled = false,
  onClick,
  ...props
}) => {
  const hasIcon = Boolean(icon);
  
  return (
    <StyledButton
      variant={variant}
      size={size}
      hasIcon={hasIcon}
      iconPosition={iconPosition}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </StyledButton>
  );
};

export default Button;