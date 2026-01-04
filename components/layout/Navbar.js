'use client';

import { useState, useEffect, useCallback, memo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Menu, X, Languages } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const { lang, toggleLanguage, t } = useLanguage();

    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setIsScrolled(window.pageYOffset > 50);
                    ticking = false;
                });
                ticking = true;
            }
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = useCallback(() => {
        setIsMenuOpen(prev => {
            const newState = !prev;
            document.body.style.overflow = newState ? 'hidden' : '';
            return newState;
        });
    }, []);

    const closeMenu = useCallback(() => {
        setIsMenuOpen(false);
        document.body.style.overflow = '';
    }, []);

    const navLinks = [
        { href: '/', label: t('nav.home') },
        { href: '/services', label: t('nav.services') },
        { href: '/pricing', label: t('nav.pricing') },
        { href: '/portfolio', label: t('nav.portfolio') },
        { href: '/contact', label: t('nav.contact'), isCta: true },
    ];

    const isActive = useCallback((href) => {
        if (href === '/') {
            return pathname === '/';
        }
        return pathname.startsWith(href);
    }, [pathname]);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
            <div className="container nav-container">
                <Link href="/" className="logo">
                    <span className="logo-text">
                        Site<span className="logo-accent">Nareo</span>.mg
                    </span>
                </Link>

                <div className="nav-right">
                    <button
                        className={`nav-toggle ${isMenuOpen ? 'active' : ''}`}
                        onClick={toggleMenu}
                        aria-label="Menu"
                    >
                        <Menu className="menu-icon" />
                        <X className="close-icon" />
                    </button>
                </div>

                <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`} id="navMenu">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={`nav-link ${isActive(link.href) ? 'active' : ''} ${link.isCta ? 'nav-cta' : ''}`}
                                onClick={closeMenu}
                                prefetch={true}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    <li className="nav-lang-item">
                        <button
                            className="lang-toggle-nav"
                            onClick={() => {
                                toggleLanguage();
                                closeMenu();
                            }}
                            aria-label="Toggle language"
                        >
                            <Languages size={20} />
                            <span>{lang === 'fr' ? 'EN' : 'FR'}</span>
                        </button>
                    </li>
                </ul>
            </div>
            <style jsx>{`
                .nav-right {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                .nav-lang-item {
                    display: flex;
                    align-items: center;
                    margin-left: 1rem;
                }
                .lang-toggle-nav {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    padding: 0.4rem 0.8rem;
                    border-radius: 50px;
                    color: white;
                    font-size: 0.875rem;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    cursor: pointer;
                }
                .navbar.scrolled .lang-toggle-nav {
                    color: var(--gray-800);
                    background: var(--gray-100);
                    border-color: var(--gray-200);
                }
                .lang-toggle-nav:hover {
                    background: var(--primary);
                    color: white;
                    border-color: var(--primary);
                }
                @media (max-width: 768px) {
                    .nav-lang-item {
                        margin-left: 0;
                        margin-top: 1rem;
                        padding-top: 1rem;
                        border-top: 1px solid var(--gray-100);
                        justify-content: center;
                    }
                    .lang-toggle-nav {
                        width: 100%;
                        justify-content: center;
                        color: var(--gray-800);
                        background: var(--gray-50);
                    }
                }
            `}</style>
        </nav>
    );
};

export default memo(Navbar);
