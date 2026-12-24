import styled from 'styled-components';

import { Section } from '@/shared/ui/new-design';

import { media } from '@/theme/media';

export const Root = styled(Section)`
    border-top: 1px solid ${({ theme }) => theme.colors.glassBorder};
    background: radial-gradient(60% 60% at 80% 20%, color-mix(in srgb, var(--accent) 6%, transparent), transparent), linear-gradient(#090b0a, #0c100e);
`;

export const List = styled.div`
    overflow: hidden;
    border: 1px solid ${({ theme }) => theme.colors.glassBorder};
    border-radius: 1rem;
    background: #111513;
`;

export const Item = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 1.5rem;
    transition: background 200ms ease;
    
    &:not(:last-child) {
        border-bottom: 1px solid ${({ theme }) => theme.colors.glassBorder};
    }
    
    &:hover {
        background: rgba(255, 255, 255, 0.03);
    }
    
    ${media.greaterThan('md')`
        grid-template-columns: repeat(12, minmax(0, 1fr));
        & > :nth-child(1) { grid-column: span 3; }
        & > :nth-child(2) { grid-column: span 3; }
        & > :nth-child(3) { grid-column: span 6; }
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
`;

export const Description = styled.p`
    margin: 0.25rem 0 0;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.875rem;
    line-height: 1.25rem;
`;
