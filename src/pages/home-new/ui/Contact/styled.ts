import styled from 'styled-components';

import { Container, Section } from '@/shared/ui/new-design';

import { media } from '@/theme/media';

export const Root = styled(Section)`
    border-top: 1px solid ${({ theme }) => theme.colors.glassBorder};
    background:
        radial-gradient(45% 95% at 30% 40%, color-mix(in srgb, var(--accent) 10%, transparent) 0%, color-mix(in srgb, var(--accent-deep) 1%, transparent) 50%, transparent 100%),
        radial-gradient(40% 100% at 70% 60%, color-mix(in srgb, var(--accent-light) 5%, transparent) 0%, color-mix(in srgb, var(--accent) 0%, transparent) 45%, transparent 100%),
        linear-gradient(160deg, #090b0a 0%, #0d1210 55%, #090b0a 100%);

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
`;
export const Layout = styled(Container)`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3rem;
    ${media.greaterThan('lg')`flex-direction: row; align-items: center; justify-content: space-between;`}
`;

export const Copy = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
`;

export const Label = styled.div`
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.75rem;
`;

export const Title = styled.h2`
    max-width: 48rem;
    margin: 0;
    color: #f3f4f6;
    font-size: 1.75rem;
    line-height: 2.125rem;
    font-weight: 600;
    letter-spacing: -0.04em;
    ${media.greaterThan('md')`font-size: 3.5rem; line-height: 3.75rem;`}
`;

export const Links = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
`;

export const Plain = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 20px;
    line-height: 1.75rem;
    transition: color 200ms ease;
    &:hover {
        color: ${({ theme }) => theme.colors.accent};
    }
`;

export const Diagram = styled.div`
    // display: none;
    width: 21.5rem;
    min-height: 12.5rem;
    position: relative;
    align-items: center;
    justify-content: center;

    ${media.greaterThan('lg')`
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
