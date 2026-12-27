import { lighten } from 'polished';
import styled, { css } from 'styled-components';

/** Визуальный стиль кнопки или ссылки-кнопки. */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'dark';

/** Общие стили для {@link StyledButton} и {@link StyledLink} (размеры, фокус, варианты). */
export const buttonBase = css<{ $variant: ButtonVariant }>`
    ${({ theme, $variant }) => css`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: ${theme.space[2]};
        min-height: 44px;
        padding: 0 ${theme.space[4]};
        font-family: ${theme.fonts.body};
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.25rem;
        border-radius: ${theme.radii.xl};
        border: none;
        cursor: pointer;
        text-decoration: none;
        transition:
            background 0.2s ease,
            color 0.2s ease,
            box-shadow 0.2s ease,
            border 0.2s ease,
            transform 0.2s ease;

        &:focus-visible {
            outline: 2px solid ${theme.colors.accent};
            outline-offset: 3px;
        }

        ${
            $variant === 'primary' &&
            css`
                color: ${theme.colors.onAccent};
                background: ${theme.colors.accent};

                &:hover {
                    background: ${lighten(0.1, theme.colors.accent)};
                }

                &:active {
                    transform: scale(0.98);
                }
            `
        }

        ${
            $variant === 'dark' &&
            css`
                color: ${theme.colors.heroButtonText};
                background: ${theme.colors.text};
                border: 1px solid ${theme.colors.text};

                &:hover {
                    background: ${lighten(0.2, theme.colors.text)};
                }
            `
        }

        ${
            $variant === 'outline' &&
            css`
                background: transparent;
                border: 1px solid ${theme.colors.accent}33;

                &:hover {
                    color: ${theme.colors.accent};
                    border: 1px solid ${theme.colors.accent};
                }
            `
        }

        ${
            $variant === 'secondary' &&
            css`
                color: ${theme.colors.accent};
                background: transparent;
                box-shadow: inset 0 0 0 1px ${theme.colors.accent};

                &:hover {
                    background: color-mix(in srgb, ${theme.colors.accent} 6%, transparent);
                }
            `
        }

        ${
            $variant === 'ghost' &&
            css`
                color: ${theme.colors.accent};
                background: transparent;

                &:hover {
                    color: ${theme.colors.accent};
                }
            `
        }
    `}
`;

/** Нативная кнопка с вариантами из `buttonBase`. Обычно используют обёртку {@link Button}. */
export const StyledButton = styled.button<{ $variant: ButtonVariant }>`
    ${buttonBase}
`;

/** Ссылка Next.js, оформленная как кнопка. Обычно через {@link Button} с `href`. */
export const StyledLink = styled.a<{ $variant: ButtonVariant }>`
    ${buttonBase}
`;
