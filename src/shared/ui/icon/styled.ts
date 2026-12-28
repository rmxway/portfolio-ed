import styled, { css } from 'styled-components';

export const IconWrapper = styled.div<{ $size?: number; $active?: boolean }>`
    ${({ $active, $size }) => css`
        pointer-events: ${$active ? 'all' : 'none'};
        font-size: ${$size || '24'}px;
    `}
`;
