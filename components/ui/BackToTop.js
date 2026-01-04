'use client';

import { useState, useEffect, useCallback, memo } from 'react';
import { ChevronUp } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const BackToTop = () => {
    const { t } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setIsVisible(window.pageYOffset > 500);
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = useCallback(() => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }, []);

    return (
        <button
            className={`back-to-top ${isVisible ? 'visible' : ''}`}
            onClick={scrollToTop}
            aria-label={t('common.back_to_top_aria')}
        >
            <ChevronUp />
        </button>
    );
};

export default memo(BackToTop);
