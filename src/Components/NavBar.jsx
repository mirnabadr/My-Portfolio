import React, { useState, useEffect } from 'react'
import { navLinks } from '../constants/index.js'

const NavBar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    
    useEffect(() => {
       const handleScroll = () => {
        const scrolled = window.scrollY > 10;
        setIsScrolled(scrolled);
        }
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [])
  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : 'not-scrolled'}`}>
        <div className="inner">
            <a className="logo" href="#hero">
                Mirna | Portfolio
            </a>
            <nav className="desktop">
                <ul>
                    {navLinks.map(({name, link}) => (
                        <li key={name} className="group">
                            <a href={link}>
                                <span>{name}</span>
                                <span className="underline"></span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <a href="#contact" className="contact-btn group">
                <div className="inner">
                    <span>Get in touch</span>
                </div>
            </a>
        </div>
    </header>
  )
}

export default NavBar