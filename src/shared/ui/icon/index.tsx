import { ElementType, FC } from 'react';

import icofont from '@/assets/fonts/icofont/icofont.json';
import { IconWrapper } from './styled';

interface IconType {
    /** Select tag of component */
    as?: ElementType;
    /** Разрешает pointer events для иконки, используемой как интерактивный элемент. */
    active?: boolean;
    /** Select icon */
    icon: keyof typeof icofont;
    /** Size icon in pixels */
    size?: number;
    /** Дополнительный CSS-класс. */
    className?: string;
}

/** Отображает иконку из зарегистрированного Icofont-шрифта. */
export const Icon: FC<IconType> = ({ as = 'i', active, icon, size, className }) => <IconWrapper as={as} className={`icofont icofont-${icon} ${className}`} $size={size} $active={active} />;
