import { pageHref } from '../../utils/routes.js';
import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';

import { Icon } from './Icon.jsx';
import { BrandWordmark } from './BrandWordmark.jsx';

const links = [
  ['home', 'Beranda'], ['dashboard', 'Dasbor'], ['learning', 'Belajar'],
  ['simulation', 'Simulasi'], ['journey', 'Perjalanan Belajar'],
];

export function Navbar() {
  const { currentPage, navigateTo, category } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  const go = (page) => {
    setMenuOpen(false);
    navigateTo(page);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const profileActive = ['form', 'summary', 'category'].includes(currentPage);
  return (
    <header className="site-header" ref={headerRef} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
    }}>
      <div className="wrap header-row">
        <button className="brand-button" aria-label="KitaInvest — Beranda" onClick={() => go('home')}>
          <BrandWordmark />
        </button>
        <button className="menu-toggle" ref={toggleRef}
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={menuOpen} aria-controls="kitainvest-main-navigation"
          onClick={() => setMenuOpen(open => !open)}>
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>
        <nav id="kitainvest-main-navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'}
          aria-label="Navigasi utama">
          {links.map(([page, label]) => (
            <a key={page} href={pageHref(page)} aria-current={currentPage === page ? 'page' : undefined}
              onClick={event => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                go(page);
              }}>
              {label}
            </a>
          ))}
        </nav>
        <button className="profile-link" aria-label="Profil Saya" onClick={() => go(category ? 'form' : 'category')}
          aria-current={profileActive ? 'page' : undefined}>
          <Icon name="user" size={21} /> Profil Saya
        </button>
      </div>
    </header>
  );
}
