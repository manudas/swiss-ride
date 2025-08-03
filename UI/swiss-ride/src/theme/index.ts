import { createTheme } from '@mui/material/styles';

// Importación de fuentes
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

import '@fontsource/lora/400.css';
import '@fontsource/lora/600.css';
import '@fontsource/lora/700.css';

// Puedes reexportar variables clave si las quieres usar en CSS o Styled Components
export const customFonts = {
  base: `'Inter', sans-serif`,
  heading: `'Lora', serif`,
};

export const customPalette = {
  primary: '#C8102E', // Rojo suizo
  secondary: '#1E1E1E', // Gris oscuro
  background: '#f5f5f5',
  text: '#111',
};

const theme = createTheme({
  typography: {
    fontFamily: customFonts.base,
    h1: {
      fontFamily: customFonts.heading,
      fontWeight: 700,
      fontSize: '3rem',
    },
    h2: {
      fontFamily: customFonts.heading,
      fontWeight: 600,
      fontSize: '2.25rem',
    },
    body1: {
      fontWeight: 400,
      fontSize: '1rem',
    },
  },
  palette: {
    primary: { main: customPalette.primary },
    secondary: { main: customPalette.secondary },
    background: {
      default: customPalette.background,
      paper: '#ffffff',
    },
    text: {
      primary: customPalette.text,
    },
  },
  shape: {
    borderRadius: 12,
  },
  spacing: 8,
});

export default theme;
