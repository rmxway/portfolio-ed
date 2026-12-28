import { motion } from 'framer-motion';
import styled, { css } from 'styled-components';

import { Card, Mono, Pill } from '@/shared/ui/new-design';

import { media } from '@/theme/media';

export const TechCard = styled(motion.create(Card))`
    min-width: 0;
    padding: 1.25rem;
    transition: border-color 200ms ease;

    ${media.greaterThan('lg')`
        padding: 1.5rem;
    `}

    &:hover {
        border-color: color-mix(in srgb, var(--accent) 60%, transparent);
    }
`;
export const Core = styled(TechCard)`
    ${media.greaterThan('md')`grid-column: span 12;`}
    ${media.greaterThan('lg')`grid-column: span 7;`}
`;
export const State = styled(TechCard)`
    ${media.greaterThan('md')`grid-column: span 7;`}
    ${media.greaterThan('lg')`grid-column: span 5;`}
`;
export const Systems = styled(TechCard)`
    ${media.greaterThan('md')`grid-column: span 5;`}
    ${media.greaterThan('lg')`grid-column: span 5;`}
`;
export const Tools = styled(TechCard)`
    ${media.greaterThan('md')`grid-column: span 12;`}
    ${media.greaterThan('lg')`grid-column: span 7;`}
`;
export const TechChip = styled(Pill)`
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.surfaceMuted};
    font-size: 0.75rem;
    line-height: 1.25rem;
    padding: 0.4375rem 0.9375rem;

    ${media.greaterThan('md')`
        font-size: 0.875rem;
        padding: 0.375rem 0.875rem;
    `}
`;

export const Grid = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;

    ${media.greaterThan('md')`
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 1.5rem;
    `}
`;

export const CardHead = styled.div<{ $compact?: boolean }>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.25rem;

    ${media.greaterThan('md')`
        margin-bottom: 1.5rem;
    `}

    & > span:first-child {
        display: flex;
        align-items: center;
        line-height: 1;
    }
`;

export const ItemGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;

    ${media.greaterThan('md')`grid-template-columns: repeat(3, 1fr);`}
`;

export const TechItem = styled.div<{ $dashed?: boolean }>`
    ${({ $dashed, theme }) => css`
        min-width: 0;
        justify-content: center;
        padding: 0.75rem;
        border: 1px ${$dashed ? 'dashed' : 'solid'} ${theme.colors.glassBorder};
        border-radius: 0.75rem;
        display: flex;
        flex-direction: column;
        background-color: ${theme.colors.surfaceMuted};

        &:hover {
            border-color: color-mix(in srgb, var(--accent) 60%, transparent);
        }

        ${media.greaterThan('lg')`
            padding: 0.875rem;
        `}

        ${
            $dashed &&
            css`
                align-items: center;
                justify-content: center;
                color: ${theme.colors.textMuted};
                background-color: ${theme.colors.background};
            `
        }
    `}
`;

export const Label = styled(Mono)<{ $accent?: boolean }>`
    ${({ theme, $accent }) => css`
        display: block;
        margin-bottom: 0.25rem;
        font-size: 0.625rem;
        line-height: 0.875rem;
        color: ${$accent ? theme.colors.accent : theme.colors.textSecondary};
    `}
`;

export const TechName = styled.div<{ $small?: boolean; $tiny?: boolean }>`
    display: inline-block;
    font-size: ${({ $tiny, $small }) => ($tiny ? '.6875rem' : $small ? '1rem' : '1.25rem')};
    line-height: ${({ $tiny, $small }) => ($tiny ? '.875rem' : $small ? '1.5rem' : '1.75rem')};
    font-weight: ${({ $tiny }) => ($tiny ? 400 : 500)};

    ${media.greaterThan('md')`
        font-size: ${({ $tiny }: { $tiny?: boolean }) => ($tiny ? '.6875rem' : '1rem')};
        line-height: ${({ $tiny }: { $tiny?: boolean }) => ($tiny ? '.875rem' : '1.5rem')};
    `}
`;

export const Rows = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0;
`;

export const Row = styled.div`
    ${({ theme }) => css`
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.625rem 0;
        border-bottom: 1px solid ${theme.colors.glassBorder};
        color: ${theme.colors.text};
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;

        ${media.greaterThan('md')`
            font-size: 1rem;
            line-height: 1.5rem;
        `}
    `}
`;

export const Chips = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
`;

export const ToolGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.625rem;

    ${media.greaterThan('md')`grid-template-columns: repeat(3, 1fr);`}
`;

export const ToolDot = styled.span<{ $active?: boolean }>`
    ${({ theme, $active }) => css`
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 50%;
        background: ${$active ? theme.colors.accent : theme.colors.textMuted};
        transition: 0.2s all;
    `}
`;

export const Tool = styled.div<{ $active?: boolean }>`
    ${({ theme, $active }) => css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        border: 1px solid ${$active ? 'color-mix(in srgb, var(--accent) 50%, transparent)' : theme.colors.glassBorder};
        border-radius: 0.75rem;
        min-height: 2.375rem;
        padding: 0.5rem 0.75rem;
        color: ${$active ? theme.colors.accent : theme.colors.text};
        background: ${$active ? 'color-mix(in srgb, var(--accent) 10%, transparent)' : theme.colors.surfaceMuted};
        font-size: 0.875rem;

        ${media.greaterThan('md')`
            padding-inline: 0.875rem;
        `}

        &:hover ${ToolDot} {
            background: ${theme.colors.accent};
        }
    `}
`;
