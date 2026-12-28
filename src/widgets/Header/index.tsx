import { useCallback, useRef, useState } from 'react';
import { useClickOutside } from '@/shared/lib/hooks';
import { Icon } from '@/shared/ui';
import { HeaderRoot, Bar, Brand, Nav, NavLink, Actions, Available, Dot, IconButton, MenuButton, MenuGlyph, MobileNav, MobileNavContent } from './styled';

const links = [
    ['Проекты', '#work'],
    ['Обо мне', '#about'],
    ['Стек', '#stack'],
    ['Опыт', '#experience'],
    ['Контакты', '#contact'],
];

interface HeaderProps {
    isLightTheme: boolean;
    onToggleTheme: () => void;
}

export function Header({ isLightTheme, onToggleTheme }: HeaderProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const mobileNavRef = useRef<HTMLElement>(null);

    const closeMenu = useCallback(() => setIsOpen(false), []);

    useClickOutside(mobileNavRef, closeMenu, { enabled: isOpen, excludeRef: menuButtonRef });

    return (
        <HeaderRoot>
            <Bar>
                <Brand href="#">
                    <Icon icon="filled-logo" />
                    Довгань Евгений
                </Brand>
                <Nav aria-label="Основная навигация">
                    {links.map(([label, href]) => (
                        <NavLink key={href} href={href}>
                            {label}
                        </NavLink>
                    ))}
                </Nav>
                <Actions>
                    <Available href="#contact" aria-label="На связи — перейти к контактам">
                        <Dot />
                        <span>На связи</span>
                    </Available>
                    <IconButton type="button" aria-label={isLightTheme ? 'Включить тёмную тему' : 'Включить светлую тему'} onClick={onToggleTheme}>
                        <Icon icon={isLightTheme ? 'outline-dark' : 'outline-light'} size={18} />
                    </IconButton>
                    <MenuButton
                        ref={menuButtonRef}
                        type="button"
                        aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
                        aria-controls="mobile-navigation"
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen((value) => !value)}
                    >
                        <MenuGlyph aria-hidden="true" $isOpen={isOpen}>
                            <span />
                        </MenuGlyph>
                    </MenuButton>
                </Actions>
            </Bar>
            <MobileNav ref={mobileNavRef} id="mobile-navigation" aria-label="Мобильная навигация" aria-hidden={!isOpen} $isOpen={isOpen}>
                <MobileNavContent>
                    {links.map(([label, href]) => (
                        <NavLink key={href} href={href} onClick={closeMenu}>
                            {label}
                        </NavLink>
                    ))}
                </MobileNavContent>
            </MobileNav>
        </HeaderRoot>
    );
}
