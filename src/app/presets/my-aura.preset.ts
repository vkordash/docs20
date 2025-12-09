// src/app/presets/my-aura.preset.ts
import { definePreset } from '@primeuix/styled';
import aura from '@primeuix/themes/aura';


export const myAura = definePreset(aura, {
     semantic: {},
     primitive: {},
     components: {}
});


/*export const myAura = definePreset(aura, {
    semantic: {
        primary: {
        50: "#bde266",
        100: "#aacb5c",
        200: "#97b552",
        300: "#849e47",
        400: "#71883d",
        500: "#5f7133",
        600: "#4c5a29",
        700: "#39441f",
        800: "#262d14",
        900: "#13170a",
        950: "#000000",
        },
  },
    // Основные токены
    primary: {
        50:  '#e6f0ff',
        100: '#b3d1ff',
        200: '#80b2ff',
        300: '#4d93ff',
        400: '#1a74ff',
        500: '#0058e6',   // ваш основной цвет
        600: '#0047b4',
        700: '#003682',
        800: '#002551',
        900: '#001421'
    },

    surface: {
        0:   '#ffffff',
        50:  '#f7f8f9',
        100: '#eef0f2',
        900: '#101418',
        950: '#0b0d10'
    },

    // Цвета текста
    text: {
        color: '#ffffff'
    },

    // Скругления и кнопки
    borderRadius: {
        md: '10px',
        lg: '14px'
    },

    button: {
        paddingY: '0.75rem',
        paddingX: '1.25rem',
        borderRadius: '12px'
    }
});*/

