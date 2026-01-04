'use client';

import { useEffect, memo } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';

const ScrollAnimationInit = () => {
    const pathname = usePathname();
    const { lang, isTransitioning } = useLanguage();

    useEffect(() => {
        if (isTransitioning) return;

        const observerOptions = {
            threshold: 0.05, // More sensitive
            rootMargin: '0px 0px -10px 0px', // Reduced margin for faster triggering
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.dataset.aosDelay) || 0;
                    
                    // Use requestAnimationFrame for smoother animations
                    if (delay) {
                        setTimeout(() => {
                            requestAnimationFrame(() => {
                                entry.target.classList.add('aos-animate');
                            });
                        }, delay);
                    } else {
                        requestAnimationFrame(() => {
                            entry.target.classList.add('aos-animate');
                        });
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements with reduced delay
        const timeoutId = setTimeout(() => {
            const animatedElements = document.querySelectorAll('[data-aos]');
            animatedElements.forEach((el) => {
                if (!el.classList.contains('aos-animate')) {
                    observer.observe(el);
                }
            });
        }, 900); // Reduced from 1500ms to match faster preloader

        return () => {
            clearTimeout(timeoutId);
            observer.disconnect();
        };
    }, [pathname, lang, isTransitioning]);

    return null;
};

export default memo(ScrollAnimationInit);
