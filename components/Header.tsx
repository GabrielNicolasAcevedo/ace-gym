"use client"

import { useEffect, useState } from 'react'
import Nav from './Nav'
import MobileNav from './MobileNav'
import Image from 'next/image'
import { Link as ScrollLink } from 'react-scroll'
import { MdMenu, MdClose } from 'react-icons/md'


const Header = () => {

  const [headerActive, setHeaderActive] = useState(false);
  const [openNav, setOpenNav] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Detect Scroll
      setHeaderActive(window.scrollY > 50)
    };

    handleScroll();

    // Add scroll event
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Clear Scroll event
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (

    <header className={`
    ${headerActive ? 'h-[100px]' : 'h-[125px]'} 
    fixed right-0 left-0 top-0 w-full
    bg-primary z-50 
    transition-[height] duration-300 ease-in-out
    `} >
      <div className='site-container h-full flex items-center justify-between'>

        {/** Logo */}
        <ScrollLink
          to="home"
          offset={-100}
          smooth
          aria-label="AceGym - Inicio"
          className="cursor-pointer"
        >
          <Image
            src={'/assets/img/logo.png'}
            width={117}
            height={55}
            alt="AceGym"
          />
        </ScrollLink>

        {/** Desktop Nav - Hidden on small devices */}
        <Nav
          containerStyles='
          text-white text-base uppercase font-medium 
          gap-4 
          hidden xl:flex 
          transition-all duration-300
        ' />

          <div className='text-white flex items-center gap-4'>
            <button
              className='
              hover:text-accent text-base uppercase
              transition-all duration-300 '
            >
              ingresar
            </button>
            <button
              className='
              hover:text-accent text-base uppercase 
              transition-all duration-300'
            >
              registrarse
            </button>
          {/** Hide/Open Menu Btn */}
          <button
            type='button'
            onClick={() => setOpenNav(prev => !prev)}
            className='text-white xl:hidden'
            aria-label={openNav ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={openNav}
            aria-controls="mobile-navigation"
            aria-hidden={!openNav}
          >
            {openNav
              ? <MdClose className='text-4xl' />
              : <MdMenu className='text-4xl' />
            }
          </button>
        </div>
      </div>

      {/** Mobile Nav - Hidden on large devices */}
      <MobileNav containerStyles={`
          absolute top-full left-0 w-full
          ${openNav
          ? 'max-h-[70vh] pt-8 pb-10'
          : 'max-h-0 pt-0 pb-0 '} 
          overflow-hidden
          flex flex-col text-center gap-6 
          bg-primary text-white 
          transition-[max-height,padding] duration-300 ease-in-out
          xl:hidden `}
        onLinkClick={() => setOpenNav(false)}
      />

    </header>
  )
}

export default Header