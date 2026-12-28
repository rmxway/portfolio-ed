import styled from 'styled-components';

import { Container, Mono } from '@/shared/ui/new-design';

import { media } from '@/theme/media';

export const Root = styled.section`
    position: relative;
    overflow: hidden;
    border-bottom: 1px solid ${({ theme }) => theme.colors.glassBorder};
    background:
        radial-gradient(65% 60% at 78% 20%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 55%),
        radial-gradient(50% 50% at 15% 85%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 55%), ${({ theme }) => theme.gradients.hero};
`;

export const Content = styled(Container)`
    position: relative;
    display: grid;
    grid-template-columns: 1fr;
    align-items: center;
    gap: 24px;

    padding-top: 2.5rem;
    padding-bottom: 3rem;

    ${media.greaterThan('sm')`
        
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3rem;
        
    `}

    ${media.greaterThan('md')`
        padding-top: 5rem;
        padding-bottom: 5rem;
        align-items: start;
    `}
`;

export const HeroMono = styled(Mono)`
    font-size: 0.6875rem;
    line-height: 1.03125rem;
    letter-spacing: 0.05em;

    ${media.lessThan('md-l')`
        font-size: 0.625rem;
        line-height: 0.9375rem;
    `}
`;
export const Availability = styled(Mono)`
    border: 0;
    padding: 0;
    background: transparent;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    text-transform: uppercase;
`;

export const Copy = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;
    ${media.lessThan('md-l')`gap: 1.5rem;`}
`;

export const Metadata = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 1rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;

    ${media.lessThan('md-l')`
        gap: 0.375rem 0.75rem;
    `}
`;

export const Status = styled.span`
    width: 0.625rem;
    height: 0.625rem;
    border: 1px solid ${({ theme }) => theme.colors.accent};
    border-radius: 50%;
    background: color-mix(in srgb, var(--accent) 25%, transparent);
`;

export const Title = styled.h1`
    margin: 0;
    color: ${({ theme }) => theme.colors.text};
    font-size: clamp(2.25rem, 6vw, 3.5rem);
    line-height: clamp(2.25rem, 6vw, 3.75rem);
    font-weight: 600;
    letter-spacing: -0.0278em;

    ${media.greaterThan('md')`
        letter-spacing: -0.04em;
    `}
`;

export const Description = styled.p`
    max-width: 42ch;
    margin: 0;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 1rem;
    line-height: 1.5;

    ${media.greaterThan('md')`
        font-size: 1.125rem;
    `}
`;

export const Actions = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.5rem;
    padding-top: 0.5rem;

    ${media.lessThan('md-l')`
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
        padding-top: 0;
    `}
`;

export const PhotoFrame = styled.div`
    position: relative;
    height: 80%;
    aspect-ratio: 1;
    transform: scale(0.9);
    border: 1px solid color-mix(in srgb, var(--accent-light) 70%, transparent);
    border-radius: 0.75rem;
    transition: transform 500ms ease;

    ${media.lessThan('md-l')`
        height: 76%;
    `}
`;

export const OuterRing = styled.div`
    position: absolute;
    inset: -1rem;
    border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
    border-radius: 0.75rem;
    transition: transform 500ms ease;
`;

export const GraphicSvg = styled.svg`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    transition: transform 500ms ease;
`;

export const Element = styled.svg`
    position: absolute;
    width: 100%;
    height: 100%;
    pointer-events: none;
    transition: transform 1500ms ease;

    @keyframes rotate {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }

    animation-name: rotate;
    animation-duration: 30s;
    animation-iteration-count: infinite;
    animation-timing-function: linear;
`;

export const Graphic = styled.div`
    position: relative;
    height: 15rem;
    overflow: hidden;
    border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
    border-radius: 1.5rem;
    background-color: ${({ theme }) => theme.colors.glassBackground};
    width: 100%;

    &:hover {
        ${PhotoFrame} {
            transform: scale(1);
        }

        ${OuterRing} {
            transform: rotate(45deg);
        }
    }

    ${Mono} {
        font-size: 10px;
    }

    ${media.greaterThan('sm')`
        margin-top: 0;
        grid-column: 7 / span 6;
        max-width: 23.25rem;        
    `}

    ${media.greaterThan('md')`
        height: 18rem;
        grid-column: 8 / span 6;
    `}

    ${media.greaterThan('lg')`
        grid-column: 8 / span 4;
    `}
`;

export const CopyColumn = styled.div`
    ${media.greaterThan('sm')`
        grid-column: 1 / span 6;
    `}
`;

export const HeroArcs = styled.svg`
    position: absolute;
    top: -6rem;
    right: 0;
    width: 680px;
    height: 520px;
    pointer-events: none;
    opacity: 0.45;
`;

export const Portrait = styled.img`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border: 1px solid ${({ theme }) => theme.colors.accent};
    border-radius: 0.75rem;
    opacity: 0.9;
`;

export const DashedRing = styled.div`
    position: absolute;
    inset: 1.25rem;
    border: 1px dashed ${({ theme }) => theme.colors.glassBorder};
    border-radius: 0.75rem;
`;

export const GraphicCenter = styled.div`
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
`;
