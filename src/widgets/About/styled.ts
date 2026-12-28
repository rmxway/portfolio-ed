import { motion } from 'framer-motion';
import styled, { css } from 'styled-components';
import { media } from '@/theme/media';

import { AccentMono, Section, Mono, SectionTitle } from '@/shared/ui/new-design';

export const Root = styled(Section)`
    ${({ theme }) => css`
        background:
            radial-gradient(60% 75% at 28% 30%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 65%),
            radial-gradient(50% 75% at 65% 75%, color-mix(in srgb, var(--accent-light) 8%, transparent), transparent 55%),
            linear-gradient(135deg, ${theme.colors.contrastBackground} 0%, ${theme.colors.contrastBackgroundSecondary} 50%, ${theme.colors.contrastBackground} 100%);
        border-top: ${theme.colors.contrastSectionBorder};
        border-bottom: ${theme.colors.contrastSectionBorder};
        color: ${theme.colors.contrastText};

        ${Mono} {
            color: ${theme.colors.contrastTextMuted};
        }

        ${AccentMono} {
            color: ${theme.colors.accent};
        }

        ${SectionTitle} {
            color: ${theme.colors.contrastText};
        }
    `}
`;
export const FeatureTitle = styled(AccentMono)`
    display: block;
    margin-bottom: 0.625rem;
    font-size: 0.6875rem;
    line-height: 1.03125rem;
    letter-spacing: 0.05em;

    ${media.greaterThan('md')`
        margin-bottom: 0.75rem;
    `}
`;

export const Layout = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;

    ${media.greaterThan('md')`
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3rem;
        align-items: start;
    `}
`;

export const Intro = styled.div`
    display: contents;

    & > :first-child {
        order: 1;
    }
    & > :last-child {
        order: 3;
    }

    ${media.greaterThan('md')`
        display: flex;
        flex-direction: column;
        grid-column: 1 / span 5;
        gap: 2.5rem;
    `}

    ${media.greaterThan('lg')`
        grid-column: 1 / span 4;
    `}
`;

export const Main = styled.div`
    display: contents;

    & > :first-child {
        order: 2;
    }
    & > :last-child {
        order: 4;
    }

    ${media.greaterThan('md')`
        display: flex;
        gap: 2rem;
        flex-direction: column;
        grid-column: 6 / span 7;
    `}

    ${media.greaterThan('lg')`
        grid-column: span 8;
    `}
`;

export const CubeCard = styled.div`
    overflow: hidden;
    border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
    border-radius: 1rem;
    padding: 1.5rem;
    background: color-mix(in srgb, ${({ theme }) => theme.colors.contrastBackgroundSecondary} 50%, transparent);
`;

export const CubeHead = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.75rem;

    ${Mono} {
        font-size: 0.65rem;
    }
`;

export const Lead = styled(motion.p)`
    margin: 0;
    color: ${({ theme }) => theme.colors.contrastText};
    font-size: 1.25rem;
    line-height: 1.75rem;
    letter-spacing: -0.025em;

    ${media.greaterThan('md')`
        font-size: 1.75rem;
        line-height: 2.25rem;
    `}
`;

export const FeatureGrid = styled.div`
    ${({ theme }) => css`
        display: grid;
        gap: 1rem;
        padding-top: 0.5rem;

        ${media.greaterThan('md')`
            padding-top: 1.5rem;
            grid-template-columns: 1fr;
            gap: 1.5rem;
            border-top: 1px solid ${theme.colors.contrastLine};
        `}

        ${media.greaterThan('lg')`
            grid-template-columns: repeat(2, minmax(0, 1fr));
        `}
    `}
`;

export const Feature = styled(motion.div)`
    border: 1px solid color-mix(in srgb, var(--accent) 20%, transparent);
    border-radius: 1rem;
    padding: 1.5rem 1.25rem 1.25rem;
    background: color-mix(in srgb, ${({ theme }) => theme.colors.contrastBackgroundSecondary} 35%, transparent);

    &:hover {
        border: 1px solid color-mix(in srgb, var(--accent) 70%, transparent);
    }

    ${media.greaterThan('md')`
        padding: 1.5rem;
    `}
`;

export const FeatureText = styled.p`
    margin: 0;
    color: ${({ theme }) => theme.colors.contrastTextMuted};
    font-size: 0.875rem;
    line-height: 1.25rem;

    ${media.greaterThan('md')`
        font-size: 1rem;
        line-height: 1.5rem;
    `}
`;
