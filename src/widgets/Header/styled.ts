import styled, { css } from 'styled-components';
import { Container } from '@/shared/ui/new-design';
import { media } from '@/theme/media';

export const HeaderRoot = styled.header`
    ${({ theme }) => css`
        position: sticky;
        top: 0;
        z-index: ${theme.zIndex.header};
        border-bottom: 1px solid ${theme.colors.glassBorder};

        &::before {
            position: absolute;
            inset: 0;
            z-index: -1;
            background: ${theme.colors.glassBackground};
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            content: '';
            pointer-events: none;
        }
    `}
`;

export const Bar = styled(Container)`
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: var(--header-bar-height);
    gap: 10px;
`;

export const Brand = styled.a`
    ${({ theme }) => css`
        display: flex;
        align-items: center;
        gap: 10px;
        color: ${theme.colors.text};
        font-size: 20px;
        line-height: 1.75rem;
        font-weight: 700;
        letter-spacing: -0.025em;
        white-space: nowrap;

        .icofont {
            font-size: inherit;
            transition: all 0.3s;
        }

        &:hover {
            .icofont {
                color: ${theme.colors.accent};
            }
        }

        ${media.lessThan('lg')`
            font-size: 16px;
            line-height: 1.5rem;
        `}
    `}
`;

export const Nav = styled.nav`
    display: none;
    align-items: center;
    gap: 2rem;

    ${media.greaterThan('lg')`display: flex;`}
`;

export const NavLink = styled.a`
    ${({ theme }) => css`
        color: ${theme.colors.textMuted};
        font-size: 14px;
        letter-spacing: 0.01em;
        font-weight: 500;
        transition: color 200ms ease;

        &:hover {
            color: ${theme.colors.accent};
        }
    `}
`;

export const Actions = styled.div`
    display: flex;
    align-items: center;
    gap: 0.375rem;

    ${media.greaterThan('lg')`gap: 0.5rem;`}
`;

export const Available = styled.a`
    ${({ theme }) => css`
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        height: 2rem;
        border: 1px solid ${theme.colors.controlBorder};
        border-radius: 0.75rem;
        padding: 0 0.625rem;
        color: ${theme.colors.text};
        background: ${theme.colors.controlBackground};
        font-size: 0.6875rem;
        font-weight: 500;
        transition: border-color 200ms ease;
        white-space: nowrap;

        &:hover {
            border-color: ${theme.colors.accent};
        }

        ${media.greaterThan('lg')`
            height: 2.25rem;
            padding: 0 1.5rem;
            font-size: 0.875rem;
        `}
    `}
`;

export const Dot = styled.span`
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.accent};
`;

export const IconButton = styled.button`
    ${({ theme }) => css`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        border: 1px solid ${theme.colors.controlBorder};
        border-radius: 0.75rem;
        color: ${theme.colors.textMuted};
        background: ${theme.colors.controlBackground};
        cursor: pointer;

        &:hover {
            border-color: ${theme.colors.accent};
            color: ${theme.colors.accent};
        }

        ${media.greaterThan('lg')`
            width: 2.25rem;
            height: 2.25rem;
        `}
    `}
`;

export const MenuButton = styled(IconButton)`
    border: 0;
    background: transparent;
    width: fit-content;
    height: 2rem;
    padding-left: 5px;

    ${media.greaterThan('lg')`display: none;`}
`;

export const MenuGlyph = styled.span<{ $isOpen: boolean }>`
    ${({ $isOpen }) => css`
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        width: 1.125rem;

        &::before,
        &::after,
        span {
            display: block;
            width: 100%;
            height: 1px;
            content: '';
            background: currentColor;
            transition:
                transform 240ms ease,
                opacity 240ms ease;
        }

        &::before {
            transform: ${$isOpen ? 'translateY(0.3125rem) rotate(45deg)' : 'none'};
        }

        span {
            opacity: ${$isOpen ? 0 : 1};
        }

        &::after {
            transform: ${$isOpen ? 'translateY(-0.3125rem) rotate(-45deg)' : 'none'};
        }
    `}
`;

export const MobileNavContent = styled(Container)`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
`;

export const MobileNav = styled.nav<{ $isOpen: boolean }>`
    ${({ theme, $isOpen }) => css`
        position: absolute;
        top: calc(100% + 1px);
        left: 0;
        width: 100%;
        border-top: 1px solid ${theme.colors.glassBorder};
        padding: 1rem 0;
        background: ${theme.colors.glassBackground};
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        opacity: ${$isOpen ? 1 : 0};
        visibility: ${$isOpen ? 'visible' : 'hidden'};
        min-height: ${$isOpen ? '0px' : '200px'};
        pointer-events: ${$isOpen ? 'auto' : 'none'};
        border-top: none;
        border-bottom: 1px solid ${theme.colors.controlBorder};
        z-index: -200;
        transition: all 0.2s;

        ${MobileNavContent} {
            transform: translateY(${$isOpen ? '0' : '-0.4rem'});
        }

        ${media.greaterThan('lg')`
            visibility: hidden;
            pointer-events: none;
        `};
    `}
`;
