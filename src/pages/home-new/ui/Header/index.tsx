import { useCallback, useRef, useState } from 'react';
import { useClickOutside } from '@/shared/lib/hooks';
import { Icon } from '@/shared/ui';
import { HeaderRoot, Bar, Brand, Nav, NavLink, Actions, Available, Dot, IconButton, MenuButton, MenuGlyph, MobileNav, MobileNavContent } from './styled';

const links = [
    ['Work', '#work'],
    ['About', '#about'],
    ['Stack', '#stack'],
    ['Experience', '#experience'],
    ['Contact', '#contact'],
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
                    Evgeny Dovgan
                </Brand>
                <Nav aria-label="Primary Navigation">
                    {links.map(([label, href]) => (
                        <NavLink key={href} href={href}>
                            {label}
                        </NavLink>
                    ))}
                </Nav>
                <Actions>
                    <Available href="#contact" aria-label="Available for work">
                        <Dot />
                        <span>Available for work</span>
                    </Available>
                    <IconButton type="button" aria-label={isLightTheme ? 'Switch to dark theme' : 'Switch to light theme'} onClick={onToggleTheme}>
                        <Icon icon={isLightTheme ? 'outline-dark' : 'outline-light'} size={18} />
                    </IconButton>
                    <MenuButton
                        ref={menuButtonRef}
                        type="button"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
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
            <MobileNav ref={mobileNavRef} id="mobile-navigation" aria-label="Mobile Navigation" aria-hidden={!isOpen} $isOpen={isOpen}>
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
