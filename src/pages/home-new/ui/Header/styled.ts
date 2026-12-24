import styled from 'styled-components';
import { Container } from '@/shared/ui/new-design';
import { media } from '@/theme/media';

export const HeaderRoot = styled.header`
    position: sticky;
    top: 0;
    z-index: ${({ theme }) => theme.zIndex.header};
    border-bottom: 1px solid ${({ theme }) => theme.colors.glassBorder};
    background: rgba(9, 11, 10, 0.9);
    backdrop-filter: blur(12px);
`;
export const Bar = styled(Container)`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 0.875rem;
    padding-bottom: 0.875rem;
    gap: 1rem;
`;
export const Brand = styled.a`
    display: flex;
    align-items: center;
    gap: 10px;
    color: ${({ theme }) => theme.colors.text};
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
            color: ${({ theme }) => theme.colors.accent};
        }
    }

    ${media.lessThan('lg')`
        font-size: 0.9375rem;
        line-height: 1.3125rem;
    `}
`;
export const Nav = styled.nav`
    display: none;
    align-items: center;
    gap: 2rem;

    ${media.greaterThan('lg')`display: flex;`}
`;
export const NavLink = styled.a`
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 14px;
    letter-spacing: 0.01em;
    font-weight: 500;
    transition: color 200ms ease;

    &:hover {
        color: ${({ theme }) => theme.colors.accent};
    }
`;
export const Actions = styled.div`
    display: flex;
    align-items: center;
    gap: 0.375rem;

    ${media.greaterThan('lg')`gap: 0.5rem;`}
`;
export const Available = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    height: 2rem;
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 0.75rem;
    padding: 0 0.625rem;
    color: ${({ theme }) => theme.colors.text};
    background: rgba(255, 255, 255, 0.06);
    font-size: 0.6875rem;
    font-weight: 500;
    transition: border-color 200ms ease;
    white-space: nowrap;

    &:hover {
        border-color: ${({ theme }) => theme.colors.accent};
    }

    ${media.greaterThan('lg')`
        height: 2.25rem;
        padding: 0 1.5rem;
        font-size: 0.875rem;
    `}
`;
export const Dot = styled.span`
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.accent};
`;
export const IconButton = styled.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 0.75rem;
    color: ${({ theme }) => theme.colors.textMuted};
    background: rgba(255, 255, 255, 0.06);
    cursor: pointer;

    ${media.greaterThan('lg')`
        width: 2.25rem;
        height: 2.25rem;
    `}

    &:hover {
        color: ${({ theme }) => theme.colors.accent};
    }
`;
export const MenuButton = styled(IconButton)`
    border: 0;
    background: transparent;
    width: 2rem;
    height: 2rem;

    ${media.greaterThan('lg')`display: none;`}
`;
export const MenuGlyph = styled.span`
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
    }
`;
export const MobileNav = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    border-top: 1px solid ${({ theme }) => theme.colors.glassBorder};
    padding: 1rem 1.5rem;
    background: #111513;

    ${media.greaterThan('md')`
        display: none;
    `}
`;
