import { useState } from 'react';
import { Icon } from '@/shared/ui';
import { HeaderRoot, Bar, Brand, Nav, NavLink, Actions, Available, Dot, IconButton, MenuButton, MenuGlyph, MobileNav } from './styled';

const links = [
    ['Work', '#work'],
    ['About', '#about'],
    ['Stack', '#stack'],
    ['Experience', '#experience'],
    ['Contact', '#contact'],
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <HeaderRoot>
            <Bar>
                <Brand href="#">
                    <Icon icon="filled-logo"/>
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
                    <Available href="#contact">
                        <Dot />
                        Available for work
                    </Available>
                    <IconButton type="button" aria-label="Switch to light theme">
                        <Icon icon="outline-light" size={18} />
                    </IconButton>
                    <MenuButton type="button" aria-label="Toggle menu" onClick={() => setIsOpen((value) => !value)}>
                        <MenuGlyph aria-hidden="true">
                            <span />
                        </MenuGlyph>
                    </MenuButton>
                </Actions>
            </Bar>
            {isOpen && (
                <MobileNav>
                    {links.map(([label, href]) => (
                        <NavLink key={href} href={href} onClick={closeMenu}>
                            {label}
                        </NavLink>
                    ))}
                </MobileNav>
            )}
        </HeaderRoot>
    );
}
