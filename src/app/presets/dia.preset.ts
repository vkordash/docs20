// src/app/presets/dia.preset.ts
import { definePreset, palette } from '@primeuix/styled';
import aura from '@primeuix/themes/aura';

      // Определение пользовательской палитры для цветов "Дія"
const primaryDiia = palette('#003591'); // Основной синий цвет
const surfaceDiia = palette('#F5F5F5'); // Светлый фон
const darkSurfaceDiia = palette('#121212'); // Темный фон
    

export const diaPreset = definePreset(aura, {

 
    // Определяем семантические токены
  semantic: {
    // Настройка основной палитры (primary color)
    
    
    // Настройка поверхностей (backgrounds) для светлой и темной схем
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: surfaceDiia[50],
          100: surfaceDiia[100],
          200: surfaceDiia[200],
          300: surfaceDiia[300],
          400: surfaceDiia[400],
          500: surfaceDiia[500],
          600: surfaceDiia[600],
          700: surfaceDiia[700],
          800: surfaceDiia[800],
          900: surfaceDiia[900],
          950: surfaceDiia[950],
        },
        // Переопределение основного цвета в светлой схеме
        primary: {
            color: primaryDiia[700], 
            hoverColor: primaryDiia[800],
            activeColor: primaryDiia[900],
        },        
      },
      dark: {
         surface: {
          0: '#000000',
          50: darkSurfaceDiia[50],
          100: darkSurfaceDiia[100],
          200: darkSurfaceDiia[200],
          300: darkSurfaceDiia[300],
          400: darkSurfaceDiia[400],
          500: darkSurfaceDiia[500],
          600: darkSurfaceDiia[600],
          700: darkSurfaceDiia[700],
          800: darkSurfaceDiia[800],
          900: darkSurfaceDiia[900],
          950: darkSurfaceDiia[950],
        },
        // Переопределение основного цвета в темной схеме
        primary: {
            color: primaryDiia[300], 
            hoverColor: primaryDiia[200],
            activeColor: primaryDiia[100],
        },
      },
    },
  },
  // Можно добавить другие примитивные настройки, например, скругление углов
  primitive: {
    borderRadius: {
      md: '8px', // Чуть более скругленные углы, чем по умолчанию в Aura
    },
  },
});