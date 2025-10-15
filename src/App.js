import React from 'react';
import './App.css';
import styled from 'styled-components';
import textStyles from './textStyles.json';
import colorStyles from './colorStyles.json';
import { FiPlus, FiArrowRight } from 'react-icons/fi';
import { COMPONENT_SPACING, SPACING } from './styles/spacing';
import { COMPONENT_BORDER_RADIUS, BORDER_RADIUS } from './styles/borderRadius';
import { BUTTON_TYPOGRAPHY } from './styles/typography';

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

// Componente wrapper para manejar props personalizadas
const Button = ({ rounded, elevated, iconBefore, iconAfter, ...props }) => {
  const hasIcon = Boolean(iconBefore || iconAfter);
  const iconPosition = iconBefore ? 'left' : iconAfter ? 'right' : null;
  
  return (
    <StyledButton 
      $rounded={rounded} 
      $elevated={elevated} 
      $hasIcon={hasIcon}
      $iconPosition={iconPosition}
      {...props}
    >
      {iconBefore && <span className="icon-before">{iconBefore}</span>}
      {props.children}
      {iconAfter && <span className="icon-after">{iconAfter}</span>}
    </StyledButton>
  );
};

// Componente de botón estilizado - Actualizado con variables de Figma
const StyledButton = styled.button`
  /* Colores basados en variantes de Figma */
  background-color: ${props => {
    if (props.variant === 'primaryLighter') return 'rgba(71, 108, 255, 0.1)'; // Figma Primary Lighter
    if (props.variant === 'secondary') return colorStyles["01_foundations"]["mode_1"]["neutral_0"];
    return props.variant === 'primary' ? colorStyles["03_theme"]["blue"]["primary_base"] : 'transparent';
  }};
  color: ${props => {
    if (props.variant === 'primaryLighter') return '#335CFF'; // Figma Primary Lighter text color
    if (props.variant === 'secondary') return colorStyles["03_theme"]["blue"]["primary_base"];
    return props.variant === 'primary' ? colorStyles["01_foundations"]["mode_1"]["neutral_0"] : colorStyles["03_theme"]["blue"]["primary_base"];
  }};
  border: ${props => props.variant === 'secondary' ? `1px solid ${colorStyles["03_theme"]["blue"]["primary_base"]}` : 'none'};
  
  /* Espaciado y forma basados en sistema de diseño original */
  border-radius: ${props => props.$rounded ? BORDER_RADIUS.full : COMPONENT_BORDER_RADIUS.button.medium};
  padding: ${props => getButtonPadding(props.$hasIcon, props.$iconPosition)};
  gap: ${props => getButtonGap(props.$hasIcon, props.$iconPosition)};
  
  /* Tipografía basada en Label/Small de Figma */
  font-family: ${BUTTON_TYPOGRAPHY.default.fontFamily};
  font-weight: ${BUTTON_TYPOGRAPHY.default.fontWeight};
  font-size: ${BUTTON_TYPOGRAPHY.default.fontSize};
  letter-spacing: ${BUTTON_TYPOGRAPHY.default.letterSpacing};
  line-height: ${BUTTON_TYPOGRAPHY.default.lineHeight};
  
  /* Layout y comportamiento */
  cursor: pointer;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${props => props.$elevated ? '0 4px 6px rgba(0, 0, 0, 0.1)' : 'none'};
  
  .icon-before, .icon-after {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px; /* Tamaño original del sistema */
    flex-shrink: 0;
  }
  
  &:hover {
    background-color: ${props => {
      if (props.variant === 'primaryLighter') return 'rgba(71, 108, 255, 0.2)'; // Hover para Primary Lighter
      if (props.variant === 'secondary') return colorStyles["01_foundations"]["mode_1"]["blue_50"];
      return props.variant === 'primary' ? colorStyles["03_theme"]["blue"]["primary_darker"] : colorStyles["03_theme"]["blue"]["primary_alpha_10"];
    }};
  }
  
  &:active {
    transform: scale(0.98);
  }
  
  &:disabled {
    background-color: ${props => props.variant === 'secondary' ? 'transparent' : colorStyles["01_foundations"]["mode_1"]["neutral_200"]};
    color: ${colorStyles["01_foundations"]["mode_1"]["neutral_400"]};
    border-color: ${props => props.variant === 'secondary' ? colorStyles["01_foundations"]["mode_1"]["neutral_200"] : 'transparent'};
    cursor: not-allowed;
    
    .icon-before, .icon-after {
      opacity: 0.5;
    }
  }
`;

// Contenedor para la demostración
const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${COMPONENT_SPACING.container.padding};
`;

const Title = styled.h1`
  font-family: "Inter", sans-serif;
  font-weight: 500;
  font-size: 40px;
  letter-spacing: -1%;
  color: ${colorStyles["02_tokens"]["light"]["text_strong_950"]};
  margin-bottom: ${SPACING[16]};
`;

const Subtitle = styled.h2`
  font-family: "Inter", sans-serif;
  font-weight: 500;
  font-size: 32px;
  letter-spacing: -0.5%;
  color: ${colorStyles["01_foundations"]["mode_1"]["neutral_600"]};
  margin: ${SPACING[48]} 0 ${SPACING[16]};
`;

const ButtonContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${COMPONENT_SPACING.section.gap};
  margin-top: ${SPACING[16]};
  margin-bottom: ${SPACING[48]};
`;

// Componente para la documentación
const DocSection = styled.div`
  margin-bottom: ${COMPONENT_SPACING.section.marginBottom};
  border: 1px solid ${colorStyles["01_foundations"]["mode_1"]["neutral_200"]};
  border-radius: ${COMPONENT_BORDER_RADIUS.card.small};
  padding: ${SPACING[24]};
`;

const DocTitle = styled.h3`
  font-family: "Inter", sans-serif;
  font-weight: 600;
  font-size: 24px;
  color: ${colorStyles["02_tokens"]["light"]["text_strong_950"]};
  margin-bottom: ${SPACING[16]};
`;

const DocDescription = styled.p`
  font-family: "Inter", sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: ${colorStyles["01_foundations"]["mode_1"]["neutral_600"]};
  margin-bottom: ${SPACING[24]};
`;

const CodeBlock = styled.pre`
  background-color: ${colorStyles["01_foundations"]["mode_1"]["blue_50"]};
  border-radius: ${COMPONENT_BORDER_RADIUS.card.small};
  padding: ${SPACING[16]};
  overflow-x: auto;
  margin-bottom: ${SPACING[24]};
  font-family: monospace;
  font-size: 14px;
  line-height: 1.4;
`;

const PropertyTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: ${SPACING[24]};
  
  th, td {
    border: 1px solid ${colorStyles["01_foundations"]["mode_1"]["neutral_200"]};
    padding: ${SPACING[12]};
    text-align: left;
  }
  
  th {
    background-color: ${colorStyles["01_foundations"]["mode_1"]["blue_50"]};
    font-weight: 600;
  }
  
  tr:nth-child(even) {
    background-color: ${colorStyles["01_foundations"]["mode_1"]["neutral_50"]};
  }
`;

const StateContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: ${SPACING[24]};
  margin-bottom: ${SPACING[24]};
`;

const StateItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING[8]};
  
  button {
    width: 120px;
    height: 40px;
  }
`;

const StateLabel = styled.div`
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: ${colorStyles["01_foundations"]["mode_1"]["neutral_600"]};
  margin-bottom: ${SPACING[8]};
`;

function App() {
  return (
    <Container>
      <Title>Documentación de Componentes</Title>
      <p>Documentación detallada de los componentes de botón basados en el diseño de Figma.</p>
      
      <DocSection>
        <DocTitle>Botón Primario</DocTitle>
        <DocDescription>
          El botón primario es el botón principal de acción en la interfaz. Se utiliza para acciones principales
          que queremos que el usuario realice. Este botón tiene un alto contraste visual para atraer la atención
          del usuario hacia las acciones más importantes.
        </DocDescription>
        
        <Subtitle>Demostración</Subtitle>
        <ButtonContainer>
          <Button variant="primary">Botón</Button>
          <Button variant="primary" iconBefore={<FiPlus />}>Botón</Button>
          <Button variant="primary" iconAfter={<FiArrowRight />}>Botón</Button>
        </ButtonContainer>
        
        <Subtitle>Estados</Subtitle>
        <StateContainer>
          <StateItem>
            <StateLabel>Normal</StateLabel>
            <Button variant="primary">Botón</Button>
          </StateItem>
          <StateItem>
            <StateLabel>Hover</StateLabel>
            <Button variant="primary" style={{backgroundColor: colorStyles["03_theme"]["blue"]["primary_darker"]}}>Botón</Button>
          </StateItem>
          <StateItem>
            <StateLabel>Deshabilitado</StateLabel>
            <Button variant="primary" disabled>Botón</Button>
          </StateItem>
        </StateContainer>
        
        <Subtitle>Propiedades</Subtitle>
        <PropertyTable>
          <thead>
            <tr>
              <th>Propiedad</th>
              <th>Tipo</th>
              <th>Valor por defecto</th>
              <th>Descripción</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>variant</td>
              <td>string</td>
              <td>'primary'</td>
              <td>Define el estilo visual del botón</td>
            </tr>
            <tr>
              <td>disabled</td>
              <td>boolean</td>
              <td>false</td>
              <td>Deshabilita el botón cuando es true</td>
            </tr>
            <tr>
              <td>rounded</td>
              <td>boolean</td>
              <td>false</td>
              <td>Aplica bordes redondeados al botón</td>
            </tr>
            <tr>
              <td>elevated</td>
              <td>boolean</td>
              <td>false</td>
              <td>Aplica sombra para dar efecto de elevación</td>
            </tr>
            <tr>
              <td>children</td>
              <td>node</td>
              <td>-</td>
              <td>Contenido del botón</td>
            </tr>
          </tbody>
        </PropertyTable>
        
        <Subtitle>Especificaciones de diseño</Subtitle>
        <PropertyTable>
          <thead>
            <tr>
              <th>Propiedad</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Color de fondo</td>
              <td>primary_base (${colorStyles["03_theme"]["blue"]["primary_base"]})</td>
            </tr>
            <tr>
              <td>Color de texto</td>
              <td>neutral_0 (${colorStyles["01_foundations"]["mode_1"]["neutral_0"]})</td>
            </tr>
            <tr>
              <td>Padding</td>
              <td>12px 24px</td>
            </tr>
            <tr>
              <td>Border radius</td>
              <td>8px</td>
            </tr>
            <tr>
              <td>Tipografía</td>
              <td>Inter, 14px, 500 weight, letter-spacing: -0.6%</td>
            </tr>
          </tbody>
        </PropertyTable>
        
        <Subtitle>Código de ejemplo</Subtitle>
        <CodeBlock>{`// Botón primario básico
<Button variant="primary">Botón</Button>

// Botón primario con icono antes del texto
<Button variant="primary" iconBefore={<FiPlus />}>Botón</Button>

// Botón primario con icono después del texto
<Button variant="primary" iconAfter={<FiArrowRight />}>Botón</Button>

// Botón primario con bordes redondeados
<Button variant="primary" rounded>Botón</Button>

// Botón primario con elevación
<Button variant="primary" elevated>Botón</Button>

// Botón primario deshabilitado
<Button variant="primary" disabled>Botón</Button>`}</CodeBlock>
      </DocSection>

      <DocSection>
        <DocTitle>Botón Primary Lighter (Figma)</DocTitle>
        <DocDescription>
          Nueva variante de botón basada en el diseño de Figma. Este botón tiene un fondo azul claro con texto azul,
          ideal para acciones secundarias que necesitan destacar pero sin el peso visual del botón primario.
          Especificaciones: padding 10px, gap 4px, border-radius 10px, tipografía Label/Small.
        </DocDescription>
        
        <Subtitle>Demostración</Subtitle>
        <ButtonContainer>
          <Button variant="primaryLighter">Botón</Button>
          <Button variant="primaryLighter" iconBefore={<FiPlus />}>Botón</Button>
          <Button variant="primaryLighter" iconAfter={<FiArrowRight />}>Botón</Button>
        </ButtonContainer>
        
        <Subtitle>Estados</Subtitle>
        <StateContainer>
          <StateItem>
            <StateLabel>Normal</StateLabel>
            <Button variant="primaryLighter">Botón</Button>
          </StateItem>
          <StateItem>
            <StateLabel>Hover</StateLabel>
            <Button variant="primaryLighter" style={{backgroundColor: 'rgba(71, 108, 255, 0.2)'}}>Botón</Button>
          </StateItem>
          <StateItem>
            <StateLabel>Deshabilitado</StateLabel>
            <Button variant="primaryLighter" disabled>Botón</Button>
          </StateItem>
        </StateContainer>
        
        <Subtitle>Especificaciones de Figma</Subtitle>
        <PropertyTable>
          <thead>
            <tr>
              <th>Propiedad</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Color de fondo</td>
              <td>rgba(71, 108, 255, 0.1)</td>
            </tr>
            <tr>
              <td>Color de texto</td>
              <td>#335CFF</td>
            </tr>
            <tr>
              <td>Padding</td>
              <td>10px (Figma)</td>
            </tr>
            <tr>
              <td>Gap</td>
              <td>4px (Figma)</td>
            </tr>
            <tr>
              <td>Border radius</td>
              <td>10px (Figma)</td>
            </tr>
            <tr>
              <td>Tipografía</td>
              <td>Label/Small - Inter, 14px, 500 weight</td>
            </tr>
            <tr>
              <td>Iconos</td>
              <td>20x20px (Figma)</td>
            </tr>
          </tbody>
        </PropertyTable>
        
        <Subtitle>Código de ejemplo</Subtitle>
        <CodeBlock>{`// Botón Primary Lighter básico
<Button variant="primaryLighter">Botón</Button>

// Con icono antes del texto
<Button variant="primaryLighter" iconBefore={<FiPlus />}>Botón</Button>

// Con icono después del texto
<Button variant="primaryLighter" iconAfter={<FiArrowRight />}>Botón</Button>`}</CodeBlock>
      </DocSection>

      <DocSection>
        <DocTitle>Botón Secundario</DocTitle>
        <DocDescription>
          El botón secundario se utiliza para acciones que son importantes pero no son la acción principal en la página.
          Tiene un estilo más sutil que el botón primario, con un fondo blanco y borde azul.
        </DocDescription>
        
        <Subtitle>Demostración</Subtitle>
        <ButtonContainer>
          <Button variant="secondary">Botón</Button>
          <Button variant="secondary" iconBefore={<FiPlus />}>Botón</Button>
          <Button variant="secondary" iconAfter={<FiArrowRight />}>Botón</Button>
        </ButtonContainer>
        
        <Subtitle>Estados</Subtitle>
        <StateContainer>
          <StateItem>
            <StateLabel>Normal</StateLabel>
            <Button variant="secondary">Botón</Button>
          </StateItem>
          <StateItem>
            <StateLabel>Hover</StateLabel>
            <Button variant="secondary" style={{backgroundColor: '#F5F8FF'}}>Botón</Button>
          </StateItem>
          <StateItem>
            <StateLabel>Deshabilitado</StateLabel>
            <Button variant="secondary" disabled>Botón</Button>
          </StateItem>
        </StateContainer>
        
        <Subtitle>Propiedades</Subtitle>
        <PropertyTable>
          <thead>
            <tr>
              <th>Propiedad</th>
              <th>Tipo</th>
              <th>Valor por defecto</th>
              <th>Descripción</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>variant</td>
              <td>string</td>
              <td>'secondary'</td>
              <td>Define el estilo visual del botón</td>
            </tr>
            <tr>
              <td>disabled</td>
              <td>boolean</td>
              <td>false</td>
              <td>Deshabilita el botón cuando es true</td>
            </tr>
            <tr>
              <td>rounded</td>
              <td>boolean</td>
              <td>false</td>
              <td>Aplica bordes redondeados al botón</td>
            </tr>
            <tr>
              <td>elevated</td>
              <td>boolean</td>
              <td>false</td>
              <td>Aplica sombra para dar efecto de elevación</td>
            </tr>
            <tr>
              <td>children</td>
              <td>node</td>
              <td>-</td>
              <td>Contenido del botón</td>
            </tr>
          </tbody>
        </PropertyTable>
        
        <Subtitle>Especificaciones de diseño</Subtitle>
        <PropertyTable>
          <thead>
            <tr>
              <th>Propiedad</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Color de fondo</td>
              <td>white</td>
            </tr>
            <tr>
              <td>Color de texto</td>
              <td>#335CFF</td>
            </tr>
            <tr>
              <td>Borde</td>
              <td>1px solid #335CFF</td>
            </tr>
            <tr>
              <td>Padding</td>
              <td>12px 24px</td>
            </tr>
            <tr>
              <td>Border radius</td>
              <td>8px</td>
            </tr>
            <tr>
              <td>Tipografía</td>
              <td>Inter, 14px, 500 weight, letter-spacing: -0.6%</td>
            </tr>
          </tbody>
        </PropertyTable>
        
        <Subtitle>Código de ejemplo</Subtitle>
        <CodeBlock>{`// Botón secundario básico
<Button variant="secondary">Botón</Button>

// Botón secundario con icono antes del texto
<Button variant="secondary" iconBefore={<FiPlus />}>Botón</Button>

// Botón secundario con icono después del texto
<Button variant="secondary" iconAfter={<FiArrowRight />}>Botón</Button>

// Botón secundario con bordes redondeados
<Button variant="secondary" rounded>Botón</Button>

// Botón secundario con elevación
<Button variant="secondary" elevated>Botón</Button>

// Botón secundario deshabilitado
<Button variant="secondary" disabled>Botón</Button>`}</CodeBlock>
      </DocSection>
    </Container>
  );
}

export default App;
