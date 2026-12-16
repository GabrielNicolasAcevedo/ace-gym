"use client"

import { Link as ScrollLink } from 'react-scroll'
import { navLinks } from "./NavLinks";

const Nav = ({ containerStyles }: { containerStyles: string }) => {
  return (
    <nav className={`${containerStyles}`}>
      {navLinks.map((link) => {
        return (
          <ScrollLink
            key={link.target}
            to={link.target}
            offset={link.offset}
            spy
            smooth
            activeClass='active'
            className='cursor-pointer hover:text-accent transition-all'
          >
            {link.name}
          </ScrollLink>
        )
      })}
    </nav>
  )
}

export default Nav