import styled from 'styled-components';

import { Section } from '@/shared/ui/new-design';

import { media } from '@/theme/media';

export const Root = styled(Section)`
    border-top: 1px solid ${({ theme }) => theme.colors.glassBorder};
    background: radial-gradient(60% 60% at 80% 20%, color-mix(in srgb, var(--accent) 6%, transparent), transparent), ${({ theme }) => theme.colors.backgroundSecondary};
`;

export const List = styled.div`
    overflow: hidden;
    border: 1px solid ${({ theme }) => theme.colors.glassBorder};
    border-radius: 1rem;
    background: ${({ theme }) => theme.colors.surface};
`;

export const Item = styled.div`
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: 0.5rem;
    padding: 1.25rem;
    transition: background 200ms ease;

    &:not(:last-child) {
        border-bottom: 1px solid ${({ theme }) => theme.colors.glassBorder};
    }

    &:hover {
        background: ${({ theme }) => theme.colors.surfaceHover};
    }

    & > :nth-child(2) {
        text-align: right;
    }

    & > :nth-child(3) {
        grid-column: 1 / -1;
    }

    ${media.greaterThan('md')`
        grid-template-columns: repeat(12, minmax(0, 1fr));
        align-items: start;
        gap: 1.5rem;
        padding: 1.25rem 1.5rem;
        
        & > :nth-child(1) { grid-column: span 2; }
        & > :nth-child(2) { grid-column: span 3; text-align: left; }
        & > :nth-child(3) { grid-column: span 7; }
    `}
`;

export const Company = styled.div`
    color: ${({ theme }) => theme.colors.text};
    font-size: 1.25rem;
    line-height: 1.75rem;
    font-weight: 500;
`;

export const Role = styled.div`
    color: ${({ theme }) => theme.colors.text};
    font-size: 0.875rem;
    line-height: 1.25rem;
    font-weight: 500;
`;

export const Description = styled.p`
    margin: 0.5rem 0 0;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.875rem;
    line-height: 1.25rem;

    ${media.greaterThan('md')`
        margin-top: 0.25rem;
    `}
`;
