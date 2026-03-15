import React, { useState } from 'react'
import '../css/Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className='header-container'>
        <div className='container'>
            <div className='header-inner'>
                <div className='logo-section'>
                    <h1 className='logo'>Rishabh</h1>
                </div>
                <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
                    <ul className='nav-list'>
                        <li className='nav-item'>
                            <a href='#home' onClick={closeMenu}>Home</a>
                        </li>
                        <li className='nav-item'>
                            <a href='#about' onClick={closeMenu}>About</a>
                        </li>
                        <li className='nav-item'>
                            <a href='#skills' onClick={closeMenu}>Skills</a>
                        </li>
                        <li className='nav-item'>
                            <a href='#projects' onClick={closeMenu}>Projects</a>
                        </li>
                        <li className='nav-item'>
                            <a href='#contact' onClick={closeMenu}>Contact</a>
                        </li>
                    </ul>
                </nav>

                {/* Hamburger Menu */}
                <button className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                    <span className='hamburger-line'></span>
                    <span className='hamburger-line'></span>
                    <span className='hamburger-line'></span>
                </button>
            </div>
        </div>
    </header>
  )
}

export default Header