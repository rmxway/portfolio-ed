import styled, { css } from 'styled-components';

import { AccentMono, Mono } from '@/shared/ui/new-design';
import { newDesignTheme as theme } from '@/theme/new-design';

import { media } from '@/theme/media';

export const ProjectNumber = styled(AccentMono)`
    border: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
    border-radius: 0.75rem;
    padding: 0.125rem 0.5rem;
    background: color-mix(in srgb, var(--accent) 10%, transparent);
    font-size: 0.6875rem;
`;
export const ProjectCategory = styled(Mono)`
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`;
export const DateMeta = styled(Mono)`
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
`;
export const DemoLink = styled.a`
    color: ${theme.colors.text};
    border-bottom: 1px solid ${theme.colors.accent};
    font-size: 0.875rem;
    transition: all 0.2s;

    &:hover {
        color: ${theme.colors.accent};
    }
`;

export const ProjectList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3rem;

    ${media.greaterThan('md')`gap: 5rem;`}
`;

export const Project = styled.article<{ $reverse?: boolean }>`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.25rem;
    align-items: start;
    padding-top: 0;

    &:first-child {
        padding-top: 0;
        border-top: 0;
    }

    ${media.greaterThan('lg')`
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3rem;
        padding-top: 3rem;
        border-top: 1px solid ${theme.colors.glassBorder};
    `}
`;

export const Details = styled.div<{ $reverse?: boolean }>`
    ${({ $reverse }) => css`
        display: flex;
        flex-direction: column;
        gap: 1.25rem;

        ${media.greaterThan('lg')`
            gap: 1.5rem;
            grid-column: span 5;
            ${$reverse && 'grid-column: 8 / span 5; grid-row: 1;'}
        `}
    `}
`;

export const ProjectImage = styled.div<{ $reverse?: boolean }>`
    ${({ $reverse }) => css`
        order: 2;
        padding: 0.75rem;
        overflow: hidden;
        border: 1px solid ${theme.colors.glassBorder};
        border-radius: 1rem;
        background: #111513;

        ${media.greaterThan('lg')`
            order: initial;
            grid-column: 6 / span 7;
            ${$reverse && 'grid-column: 1 / span 7; grid-row: 1;'}
        `}
    `}
`;

export const ProjectImageElement = styled.img`
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: 0.75rem;
`;

export const ProjectMeta = styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid ${theme.colors.glassBorder};
`;

export const ProjectType = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;

export const DateDot = styled.span`
    display: none;
    width: 0.375rem;
    height: 0.375rem;
    border-radius: 50%;
    background: ${theme.colors.accent};
    
    ${media.greaterThan('sm')`
        display: inline-block;
    `}
`;

export const ProjectTitle = styled.h3`
    margin: 0.5rem 0 0;
    color: ${theme.colors.text};
    font-size: 1.75rem;
    line-height: 2.25rem;
    font-weight: 500;
    letter-spacing: -0.03em;
`;

export const Subtitle = styled.p`
    margin: 0.25rem 0 0;
    color: ${theme.colors.textMuted};
    font-size: 0.75rem;
    line-height: 1rem;
`;

export const Description = styled.p`
    margin: 0;
    color: ${theme.colors.textMuted};
    font-size: 1rem;
    line-height: 1.5rem;
`;

export const Tags = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
`;

export const Links = styled.div`
    display: flex;
    align-items: center;
    gap: 1.5rem;
`;

export const TextLink = styled.a`
    color: ${theme.colors.textMuted};
    font-size: 0.875rem;
    transition: color 200ms ease;
    
    &:hover {
        color: ${theme.colors.accent};
    }
`;
