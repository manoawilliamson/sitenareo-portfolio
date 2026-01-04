'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState('fr');
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        // Check localStorage and cookies for saved language
        const savedLang = localStorage.getItem('site-lang') || getCookie('site-lang');
        if (savedLang && (savedLang === 'fr' || savedLang === 'en')) {
            setLang(savedLang);
        }
        setIsHydrated(true);
    }, []);

    const toggleLanguage = useCallback(() => {
        const newLang = lang === 'fr' ? 'en' : 'fr';
        
        // Save to both localStorage and cookie
        localStorage.setItem('site-lang', newLang);
        setCookie('site-lang', newLang, 365);
        
        // Smooth transition without page reload
        setIsTransitioning(true);
        
        // Small delay for smooth animation
        setTimeout(() => {
            setLang(newLang);
            setTimeout(() => {
                setIsTransitioning(false);
            }, 300);
        }, 150);
    }, [lang]);

    const t = useCallback((key) => {
        const keys = key.split('.');
        let value = translations[lang];

        for (const k of keys) {
            if (value && Object.prototype.hasOwnProperty.call(value, k)) {
                value = value[k];
            } else {
                if (process.env.NODE_ENV === 'development') {
                    console.warn(`Translation key not found: ${key} for language: ${lang}`);
                }
                return key;
            }
        }

        return value;
    }, [lang]);

    const value = useMemo(
        () => ({ lang, toggleLanguage, t, isTransitioning, isHydrated }),
        [lang, toggleLanguage, t, isTransitioning, isHydrated]
    );

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};

// Helper functions for cookie management
function setCookie(name, value, days) {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
}

function getCookie(name) {
    const nameEQ = name + '=';
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}
