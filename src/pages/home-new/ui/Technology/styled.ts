import styled, { css } from 'styled-components';

import { Card, Mono, Pill } from '@/shared/ui/new-design';

import { media } from '@/theme/media';

export const TechCard = styled(Card)`
    padding: 1.5rem;
    transition: border-color 200ms ease;
    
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
    background: #0d1210;
    font-size: 0.875rem;
    line-height: 1.25rem;
    padding: 0.375rem 0.875rem;
`;

export const Grid = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    
    ${media.greaterThan('md')`grid-template-columns: repeat(12, minmax(0, 1fr));`}
`;

export const CardHead = styled.div<{ $compact?: boolean }>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${({ $compact }) => ($compact ? '1.5rem' : '2rem')};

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
    
    ${media.greaterThan('sm')`grid-template-columns: repeat(3, 1fr);`}
`;

export const TechItem = styled.div<{ $dashed?: boolean }>`
    ${({ $dashed, theme }) => css`
        padding: 0.875rem;
        border: 1px ${$dashed ? 'dashed' : 'solid'} ${theme.colors.glassBorder};
        border-radius: 0.75rem;
        display: flex;
        flex-direction: column;
        background-color: #0d1210;
        transition: all 0.2s;
        &:hover {
            border-color: color-mix(in srgb, var(--accent) 60%, transparent);
        }

        ${
            $dashed &&
            css`
                align-items: center;
                justify-content: center;
                color: ${theme.colors.textMuted};
                background-color: #090b0a;
            `
        }
    `}
`;

export const Label = styled(Mono)<{ $accent?: boolean }>`
    display: block;
    margin-bottom: 0.25rem;
    font-size: 0.625rem;
    line-height: 0.875rem;
    color: ${({ theme, $accent }) => ($accent ? theme.colors.accent : theme.colors.textSecondary)};
`;

export const TechName = styled.div<{ $small?: boolean; $tiny?: boolean }>`
    display: inline-block;
    font-size: ${({ $tiny, $small }) => ($tiny ? '.6875rem' : $small ? '1rem' : '1.25rem')};
    line-height: ${({ $tiny, $small }) => ($tiny ? '.875rem' : $small ? '1.5rem' : '1.75rem')};
    font-weight: ${({ $tiny }) => ($tiny ? 400 : 500)};
`;

export const Rows = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
`;

export const Row = styled.div`
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 0.625rem;
    border-bottom: 1px solid ${({ theme }) => theme.colors.glassBorder};
    color: ${({ theme }) => theme.colors.text};
    font-size: 1rem;
    line-height: 1.5rem;
    font-weight: 500;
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
    
    ${media.greaterThan('sm')`grid-template-columns: repeat(3, 1fr);`}
`;

export const ToolDot = styled.span<{ $active?: boolean }>`
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.textMuted)};
    transition: 0.2s all;
`;

export const Tool = styled.div<{ $active?: boolean }>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    border: 1px solid ${({ theme, $active }) => ($active ? 'color-mix(in srgb, var(--accent) 50%, transparent)' : theme.colors.glassBorder)};
    border-radius: 0.75rem;
    padding: 0.5rem 1rem;
    color: ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.text)};
    background: ${({ $active }) => ($active ? 'color-mix(in srgb, var(--accent) 10%, transparent)' : '#0d1210')};
    font-size: 0.875rem;

    &:hover ${ToolDot} {
        background: ${({ theme }) => theme.colors.accent};
    }
`;
