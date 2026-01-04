'use client';

import { useState, useEffect, memo } from 'react';
import { useLanguage } from '@/context/LanguageContext';

const Preloader = () => {
    const { isTransitioning, isHydrated } = useLanguage();
    const [isLoading, setIsLoading] = useState(true);
    const [shouldRender, setShouldRender] = useState(true);

    useEffect(() => {
        if (!isHydrated) return;

        // Fast initial load
        const timer = setTimeout(() => {
            setIsLoading(false);
            // Remove from DOM after fade-out animation
            setTimeout(() => setShouldRender(false), 400);
        }, 800); // Reduced from 1200ms

        return () => clearTimeout(timer);
    }, [isHydrated]);

    // Handle language transitions smoothly
    useEffect(() => {
        if (isTransitioning) {
            setShouldRender(true);
            setIsLoading(true);
        } else if (isHydrated) {
            setIsLoading(false);
        }
    }, [isTransitioning, isHydrated]);

    if (!shouldRender) return null;

    return (
        <div className={`preloader ${!isLoading ? 'fade-out' : ''}`}>
            <div className="preloader-content">
                <div className="preloader-logo">
                    <span className="logo-text">
                        Site<span className="logo-accent">Nareo</span>
                    </span>
                </div>
                <div className="preloader-bar">
                    <div className="preloader-progress"></div>
                </div>
            </div>
        </div>
    );
};

export default memo(Preloader);
