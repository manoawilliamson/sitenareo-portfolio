'use client';

import { memo, useMemo } from 'react';
import Link from 'next/link';
import { Globe, Facebook, Instagram, Linkedin, MessageCircle, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();
    const currentYear = useMemo(() => new Date().getFullYear(), []);

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <Link href="/" className="logo">
                            <span className="logo-text">
                                Site<span className="logo-accent">Nareo</span>
                            </span>
                        </Link>
                        <p className="footer-tagline">
                            {t('footer.tagline').split('. ')[0]}.<br />
                            {t('footer.tagline').split('. ')[1]}
                        </p>
                        <div className="footer-social">
                            <a href="#" className="social-link" aria-label="Facebook">
                                <Facebook />
                            </a>
                            <a href="#" className="social-link" aria-label="Instagram">
                                <Instagram />
                            </a>
                            <a href="#" className="social-link" aria-label="LinkedIn">
                                <Linkedin />
                            </a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>{t('footer.nav_header')}</h4>
                        <ul>
                            <li><Link href="/">{t('nav.home')}</Link></li>
                            <li><Link href="/services">{t('nav.services')}</Link></li>
                            <li><Link href="/pricing">{t('nav.pricing')}</Link></li>
                            <li><Link href="/portfolio">{t('nav.portfolio')}</Link></li>
                            <li><Link href="/contact">{t('nav.contact')}</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>{t('footer.services_header')}</h4>
                        <ul>
                            <li><Link href="/services">{t('footer.services_list.vitrine')}</Link></li>
                            <li><Link href="/services">{t('footer.services_list.ecommerce')}</Link></li>
                            <li><Link href="/services">{t('footer.services_list.booking')}</Link></li>
                            <li><Link href="/services">{t('footer.services_list.maintenance')}</Link></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>{t('footer.contact_header')}</h4>
                        <ul>
                            <li>
                                <MessageCircle />
                                <a href="https://wa.me/261388989201">+261 38 89 892 01</a>
                            </li>
                            <li>
                                <Mail />
                                <a href="mailto:williamsonmanoa@gmail.com">williamsonmanoa@gmail.com</a>
                            </li>
                            <li>
                                <MapPin />
                                <span>Antananarivo, Madagascar</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} SiteNareo - {t('footer.rights')}</p>
                    <div className="footer-legal">
                        <a href="#">{t('footer.legal')}</a>
                        <a href="#">{t('footer.privacy')}</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default memo(Footer);
