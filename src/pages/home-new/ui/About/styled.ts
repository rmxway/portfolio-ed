import styled from 'styled-components';

import { AccentMono, Section } from '@/shared/ui/new-design';

import { media } from '@/theme/media';

export const Root = styled(Section)`
    background:
        radial-gradient(60% 75% at 28% 30%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 65%),
        radial-gradient(50% 75% at 65% 75%, color-mix(in srgb, var(--accent-light) 8%, transparent), transparent 55%), linear-gradient(135deg, #090b0a 0%, #0d1210 50%, #090b0a 100%);
    border-top: 1px solid ${({ theme }) => theme.colors.glassBorder};
    border-bottom: 1px solid ${({ theme }) => theme.colors.glassBorder};
    color: #f3f4f6;
`;
export const FeatureTitle = styled(AccentMono)`
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.6875rem;
    line-height: 0.875rem;
    letter-spacing: 0.08em;
`;

export const Layout = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 2.5rem;
    
    ${media.greaterThan('lg')`
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3rem;
        align-items: start;
    `}
`;

export const Intro = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
    
    ${media.greaterThan('lg')`grid-column: span 4;`}
`;

export const Main = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;
    
    ${media.greaterThan('lg')`grid-column: span 8;`}
`;

export const CubeCard = styled.div`
    overflow: hidden;
    border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
    border-radius: 1rem;
    padding: 1.5rem;
    background: rgba(17, 21, 19, 0.5);
`;

export const CubeHead = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.75rem;
`;

export const Lead = styled.p`
    margin: 0;
    color: #f3f4f6;
    font-size: 1.25rem;
    line-height: 1.75rem;
    letter-spacing: -0.025em;

    ${media.greaterThan('md')`
        font-size: 1.75rem;
        line-height: 2.25rem;
    `}
`;

export const FeatureGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid ${({ theme }) => theme.colors.glassBorder};
    
    ${media.greaterThan('md')`grid-template-columns: repeat(2, minmax(0, 1fr));`}
`;

export const Feature = styled.div`
    border: 1px solid color-mix(in srgb, var(--accent) 20%, transparent);
    border-radius: 1rem;
    padding: 1.5rem;
    background: #11151355;
    transition: all 0.2s;

    &:hover {
        border: 1px solid color-mix(in srgb, var(--accent) 70%, transparent);
    }
`;

export const FeatureText = styled.p`
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1rem;
    line-height: 1.5rem;
`;
