import styled, { css } from 'styled-components';
import { darken, lighten } from 'polished';
import { media } from '@/theme/media';

export const Page = styled.main`
    ${({ theme }) => css`
        min-height: 100vh;
        --header-bar-height: 3.75rem;
        --header-height: calc(var(--header-bar-height) + 1px);
        --accent: ${theme.colors.accent};
        --accent-light: ${lighten(0.1, theme.colors.accent)};
        --accent-dark: ${darken(0.3, theme.colors.accent)};
        --accent-deep: ${darken(0.55, theme.colors.accent)};
        color: ${theme.colors.text};
        background: ${theme.colors.background};
        font-family: ${theme.fonts.body};

        ${media.greaterThan('lg')`
            --header-bar-height: 4rem;
        `}
    `}
`;

export const Container = styled.div`
    width: calc(100% - 2.5rem);
    max-width: 1200px;
    margin: 0 auto;

    ${media.greaterThan('md')`
        width: calc(100% - 5rem);
    `}
`;

export const Section = styled.section`
    position: relative;
    padding: 3.5rem 0;
    scroll-margin-top: var(--header-height, 0px);

    ${media.greaterThan('md')`
        padding: 5rem 0;
    `}
`;
export const SectionHeading = styled.div<{ $large?: boolean }>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: ${({ $large }) => ($large ? '2.5rem' : '2rem')};
    padding-bottom: ${({ $large }) => ($large ? '0.875rem' : '1rem')};
    border-bottom: 1px solid ${({ theme }) => theme.colors.glassBorder};

    ${media.greaterThan('md')`
        gap: 0.75rem;
        margin-bottom: ${({ $large }: { $large?: boolean }) => ($large ? '4rem' : '3rem')};
        padding-bottom: 1rem;
    `}
`;
export const SectionTitle = styled.h2`
    margin: 0;
    color: ${({ theme }) => theme.colors.text};
    font-size: 1.75rem;
    line-height: 2.25rem;
    font-weight: 500;
    letter-spacing: -0.03em;
`;
export const SectionHeadingGroup = styled.div`
    display: flex;
    align-items: center;
    gap: 0.625rem;

    ${media.greaterThan('md')`
        gap: 0.75rem;
    `}
`;
export const Mono = styled.span`
    color: ${({ theme }) => theme.colors.textMuted};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.75rem;
    line-height: 2;
`;
export const AccentMono = styled(Mono)`
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
`;
export const Card = styled.div`
    border: 1px solid ${({ theme }) => theme.colors.glassBorder};
    border-radius: 1rem;
    background: ${({ theme }) => theme.colors.surface};
`;
export const Pill = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    border: 1px solid ${({ theme }) => theme.colors.glassBorder};
    border-radius: 0.75rem;
    padding: 0.3125rem 0.8125rem;
    color: ${({ theme }) => theme.colors.textMuted};
    background: ${({ theme }) => theme.colors.surfaceMuted};
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 0.75rem;
    line-height: 1rem;
    font-weight: 500;
    letter-spacing: 0.02em;

    ${media.greaterThan('md')`
        padding: 0.25rem 0.75rem;
    `}
`;
