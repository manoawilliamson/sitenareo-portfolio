'use client';

import { memo } from 'react';
import Link from 'next/link';
import {
    Sparkles,
    Rocket,
    CheckCircle,
    TrendingUp,
    Users
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <section className="hero">
            <div className="hero-bg">
              
                {/* Dark overlay for text readability */}
                <div className="hero-overlay"></div>
            </div>

            <div className="container hero-container">
                <div className="hero-content">
                    <div className="hero-badge">
                        <Sparkles />
                        <span>{t('hero.badge')}</span>
                    </div>

                    <h1 className="hero-title">
                        {t('hero.title')}
                        {t('hero.title_extra') && <><br />{t('hero.title_extra')} </>}
                        <span className="highlight">{t('hero.title_highlight')}</span>
                    </h1>

                    <p className="hero-subtitle">
                        {t('hero.subtitle')}
                    </p>

                    <div className="hero-cta">
                        <Link href="/contact" className="btn btn-primary btn-lg">
                            <Rocket />
                            {t('hero.cta_primary')}
                        </Link>
                        <Link href="/services" className="btn btn-outline-light btn-lg">
                            {t('hero.cta_secondary')}
                        </Link>
                    </div>

                    <div className="hero-trust">
                        <div className="trust-item">
                            <CheckCircle />
                            <span>{t('hero.trust_1')}</span>
                        </div>
                        <div className="trust-item">
                            <CheckCircle />
                            <span>{t('hero.trust_2')}</span>
                        </div>
                        <div className="trust-item">
                            <CheckCircle />
                            <span>{t('hero.trust_3')}</span>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-image-wrapper">
                        <div className="browser-mockup">
                            <div className="browser-header">
                                <div className="browser-dots">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                                <div className="browser-url">{t('hero.visual_url')}</div>
                            </div>
                            <div className="browser-content">
                                <div className="mock-nav"></div>
                                <div className="mock-hero">
                                    <div className="mock-text"></div>
                                    <div className="mock-btn"></div>
                                </div>
                                <div className="mock-cards">
                                    <div className="mock-card"><div className="mock-icon"></div></div>
                                    <div className="mock-card"><div className="mock-icon"></div></div>
                                    <div className="mock-card"><div className="mock-icon"></div></div>
                                </div>
                            </div>
                        </div>

                        <div className="floating-card card-1">
                            <TrendingUp />
                            <span>{t('hero.floating_1')}</span>
                        </div>

                        <div className="floating-card card-2">
                            <Users />
                            <span>{t('hero.floating_2')}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default memo(Hero);
