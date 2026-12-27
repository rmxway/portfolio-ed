import type { AppTheme } from '@/types/theme';
import { darken } from 'polished';

const colors = {
    background: '#090b0a',
    backgroundSecondary: '#0d1210',
    text: '#f8fafc',
    textMuted: '#94a3b8',
    textSecondary: '#8a9a90',
    accent: '#34d399',
    onAccent: '#222222',
    heroButtonBackground: '#34d399',
    heroButtonText: '#222222',
    glassBorder: 'rgba(255, 255, 255, 0.1)',
    glassBackground: 'rgba(17, 21, 19, 0.6)',
    surface: '#111513',
    surfaceMuted: '#0d1210',
    surfaceHover: 'rgba(255, 255, 255, 0.03)',
    controlBorder: 'rgba(255, 255, 255, 0.15)',
    controlBackground: 'rgba(255, 255, 255, 0.06)',
    contrastBackground: '#090b0a',
    contrastBackgroundSecondary: '#0d1210',
    contrastText: '#f3f4f6',
    contrastTextMuted: '#8a9a90',
    contrastSectionBorder: '1px solid rgba(255, 255, 255, 0.1)',
    contrastLine: 'rgba(255, 255, 255, 0.1)',
    footerBorder: 'rgba(255, 255, 255, 0.1)',
    gray50: '#f8fafc',
    gray100: '#f1f5f9',
    gray200: '#e2e8f0',
    gray300: '#cbd5e1',
    gray400: '#94a3b8',
    gray500: '#64748b',
    gray600: '#475569',
    gray700: '#334155',
    gray800: '#1e293b',
    gray900: '#0f172a',
};
const gradients = {
    hero: 'linear-gradient(180deg, #090b0a 0%, #0d1210 100%)',
    heroAccent: `radial-gradient(60% 55% at 75% 25%, ${darken(0.3, colors.accent)}, transparent)`,
    card: '#111513',
};
const typography = {
    heroTitle: 'clamp(2.25rem, 5vw, 3.5rem)',
    sectionTitle: 'clamp(1.75rem, 3vw, 2.5rem)',
    lead: '1.125rem',
    body: '1rem',
};
const shadows = {
    sm: '0 2px 8px rgba(0, 0, 0, 0.18)',
    md: '0 8px 24px rgba(0, 0, 0, 0.24)',
    cardHover: '0 16px 40px rgba(0, 0, 0, 0.28)',
};
const space: AppTheme['space'] = ['0', '0.25rem', '0.5rem', '1rem', '1.5rem', '2rem', '3rem'];
const radii = {
    sm: '0.125rem',
    md: '0.25rem',
    lg: '0.5rem',
    xl: '0.75rem',
    full: '9999px',
};
const fonts = {
    body: 'Geist, system-ui, sans-serif',
    mono: 'Geist Mono, ui-monospace, monospace',
};
const zIndex = {
    header: 50,
    modal: 200,
};
const breakpoints = {
    xs: '480px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
};

export const newDesignTheme: AppTheme = {
    name: 'dark',
    colors,
    gradients,
    typography,
    shadows,
    space,
    radii,
    fonts,
    zIndex,
    breakpoints,
};

export const newDesignLightTheme: AppTheme = {
    ...newDesignTheme,
    name: 'light',
    colors: {
        ...colors,
        background: '#f9f9f9',
        backgroundSecondary: '#f5f6f8',
        text: '#000000',
        textMuted: '#747878',
        textSecondary: '#444748',
        accent: '#3982ec',
        onAccent: '#ffffff',
        heroButtonBackground: '#000000',
        heroButtonText: '#ffffff',
        glassBorder: '#c4c7c7',
        glassBackground: 'rgba(249, 249, 249, 0.75)',
        surface: '#ffffff',
        surfaceMuted: '#f3f3f3',
        surfaceHover: '#f5f6f8',
        controlBorder: '#e2e5e9',
        controlBackground: '#ffffff',
        contrastBackground: '#0d1117',
        contrastBackgroundSecondary: '#141820',
        contrastText: '#f3f4f6',
        contrastTextMuted: '#aeb8c7',
        contrastSectionBorder: '0',
        contrastLine: 'rgba(255, 255, 255, 0.15)',
        footerBorder: 'rgba(255, 255, 255, 0.06)',
    },
    gradients: {
        ...gradients,
        hero: 'linear-gradient(180deg, #f9f9f9 0%, #f1f4f9 100%)',
        card: '#ffffff',
    },
    shadows: {
        sm: '0 2px 8px rgba(0, 0, 0, 0.04)',
        md: '0 8px 24px rgba(0, 0, 0, 0.06)',
        cardHover: '0 16px 40px rgba(0, 0, 0, 0.1)',
    },
};
