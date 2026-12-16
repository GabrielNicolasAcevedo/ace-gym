"use client"

import { Link as ScrollLink } from 'react-scroll'
import { navLinks } from './NavLinks'

type MobileNavProps = {
    containerStyles: string,
    onLinkClick: () => void
}

const MobileNav = ({
    containerStyles,
    onLinkClick
}: MobileNavProps) => {


    return (
        <nav
            id="mobile-navigation"
            className={`${containerStyles}`}
        >
            {navLinks.map((link) => (
                <ScrollLink
                    key={link.target}
                    to={link.target}
                    offset={link.offset}
                    spy
                    smooth
                    activeClass='active'
                    onClick={onLinkClick}
                    className='cursor-pointer hover:text-accent transition-all'
                >
                    {link.name}
                </ScrollLink>
            )
            )}
        </nav>
    )
}

export default MobileNav