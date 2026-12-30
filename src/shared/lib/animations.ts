import type { Target, Variants } from 'framer-motion';

const isIOSWebKit = globalThis.CSS?.supports('-webkit-touch-callout', 'none');

function revealOpacity(opacity: number): Target {
    // Motion animates the custom property in JS, avoiding the native opacity
    // animation handoff that can flash on iOS Safari (Motion issue #3778).
    return isIOSWebKit ? { opacity: 'var(--reveal-opacity)', '--reveal-opacity': opacity } : { opacity };
}

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
};

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
};

export const staggerContainer: Variants = {
    hidden: revealOpacity(0),
    visible: {
        ...revealOpacity(1),
        transition: { staggerChildren: 0.08, delayChildren: 0.06 },
    },
};

export const staggerItem: Variants = {
    hidden: { ...revealOpacity(0), y: 16 },
    visible: {
        ...revealOpacity(1),
        y: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
};

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
};

export const revealOnScroll = {
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true, margin: '-120px' },
} as const;
