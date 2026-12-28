import styled, { css } from 'styled-components';
import { Container } from '@/shared/ui/new-design';

export const Root = styled.footer`
    ${({ theme }) => css`
        border-top: 1px solid ${theme.colors.footerBorder};
        color: ${theme.colors.contrastTextMuted};
        background:
            radial-gradient(50% 80% at 80% 50%, color-mix(in srgb, var(--accent) 2%, transparent) 0%, transparent 100%),
            radial-gradient(40% 70% at 15% 50%, color-mix(in srgb, var(--accent-light) 1%, transparent) 0%, transparent 100%), ${theme.colors.contrastBackground};
    `}
`;

export const Content = styled(Container)`
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 1.5rem;
    padding-bottom: 1.5rem;

    span {
        font-size: 14px;
        opacity: 0.5;
    }
`;
