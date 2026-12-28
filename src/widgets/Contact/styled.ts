import { motion } from 'framer-motion';
import styled, { css } from 'styled-components';

import { Container, Section } from '@/shared/ui/new-design';

import { media } from '@/theme/media';
import { IconWrapper } from '@/shared/ui/icon/styled';

export const Root = styled(Section)`
    ${({ theme }) => css`
        border-top: ${theme.colors.contrastSectionBorder};
        background:
            radial-gradient(45% 95% at 30% 40%, color-mix(in srgb, var(--accent) 10%, transparent) 0%, color-mix(in srgb, var(--accent-deep) 1%, transparent) 50%, transparent 100%),
            radial-gradient(40% 100% at 70% 60%, color-mix(in srgb, var(--accent-light) 5%, transparent) 0%, color-mix(in srgb, var(--accent) 0%, transparent) 45%, transparent 100%),
            linear-gradient(160deg, ${theme.colors.contrastBackground} 0%, ${theme.colors.contrastBackgroundSecondary} 55%, ${theme.colors.contrastBackground} 100%);
        z-index: 0;
        overflow: hidden;
        max-width: 100%;

        .grid {
            pointer-events: none;
            mix-blend-mode: overlay;
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translate(-50%, 0);
            z-index: -1;
        }
    `}
`;
export const Layout = styled(motion.create(Container))`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    gap: 2rem;

    ${media.greaterThan('md')`
        flex-direction: row;
        align-items: center;
        gap: 1.5rem;
    `}
`;

export const Copy = styled(motion.div)`
    display: flex;
    flex-direction: column;
    gap: 2rem;

    ${media.lessThan('md-l')`
        align-self: stretch;
    `}

    ${media.greaterThan('md')`
        gap: 2.5rem;
    `}
`;

export const Label = styled.div`
    ${({ theme }) => css`
        display: flex;
        align-items: center;
        gap: 0.625rem;
        color: ${theme.colors.contrastTextMuted};
        font-family: ${theme.fonts.mono};
        font-size: 0.75rem;

        ${media.greaterThan('md')`
            gap: 0.75rem;
        `}
    `}
`;

export const Title = styled.h2`
    max-width: 48rem;
    margin: 0;
    color: ${({ theme }) => theme.colors.contrastText};
    font-size: clamp(1.75rem, 5vw, 3.5rem);
    line-height: 2.125rem;
    font-weight: 600;
    letter-spacing: -0.04em;

    ${media.greaterThan('md')`
        line-height: 1.0714;
    `}
`;

export const Links = styled.div`
    ${({ theme }) => css`
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem;

        & > a:not(:first-child) {
            color: ${theme.colors.contrastText};
        }

        ${media.greaterThan('md')`
            gap: 1rem;
            padding-top: 1rem;
        `}

        ${media.lessThan('md-l')`
            justify-content: center;

            > a {
                justify-content: center;
                width: 44px;
                height: 44px;
                padding: 0;
                gap: 0;
                color: ${theme.colors.contrastTextMuted};
                background: transparent;
                border: 0;
                border-radius: 0;
                box-shadow: none;

                &:hover {
                    color: var(--accent);
                    background: transparent;
                    border: 0;
                }
            }

            span {
                display: none;
            }

            ${IconWrapper} {
                font-size: 24px;
            }
        `}
    `}
`;

export const Plain = styled.a`
    ${({ theme }) => css`
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        color: ${theme.colors.contrastTextMuted};
        font-size: 20px;
        line-height: 1.75rem;
        transition: color 200ms ease;

        &:hover {
            color: ${theme.colors.accent};
        }
    `}
`;

export const Diagram = styled(motion.div)`
    width: 15rem;
    position: relative;
    align-items: center;
    justify-content: center;
    align-self: center;

    ${media.greaterThan('md')`
        width: auto;
        display: flex;
        align-items: center;
        justify-content: center;
    `}
`;

export const DiagramGlow = styled.div`
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--accent) 22%, transparent) 5%, transparent 60%);
`;
