"use client"

import { Link as ScrollLink } from 'react-scroll'

const links = [
    { name: "Inicio", target: "home", offset: -100 },
    { name: "Nosotros", target: "about", offset: -80 },
    { name: "Clases", target: "class", offset: -80 },
    { name: "Equipo", target: "team", offset: 0 },
    { name: "Planes", target: "prices", offset: -40 },
    { name: "Testimonios", target: "testimonial", offset: 0 },
    { name: "Blog", target: "blog", offset: 0 },
    { name: "Contacto", target: "contact", offset: 0 },
]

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
            {links.map((link) => (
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