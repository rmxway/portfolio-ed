import { ElementType, FC } from 'react';

import icofont from '@/assets/fonts/icofont/icofont.json';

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
const Icon: FC<IconType> = ({
	as: Tag = 'i',
	active,
	icon,	
	size,
	className,
}) => (
	<Tag
		className={`icofont icofont-${icon} ${className}`}
		style={{
			pointerEvents: active ? 'all' : 'none',
			fontSize: size,
		}}
	/>
);
export { Icon };
export default Icon;
