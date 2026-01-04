'use client';

import { useEffect, useRef, useState } from 'react';
import {
    MapPin,
    Wallet,
    Headphones,
    Award,
    Clock,
    Smile,
    Zap,
    ShieldCheck
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

function AnimatedCounter({ target, duration = 2000 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    const startTime = Date.now();

                    const animate = () => {
                        const elapsed = Date.now() - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        setCount(Math.floor(progress * target));

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        }
                    };

                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [target, duration]);

    return <span ref={ref}>{count}</span>;
}

export default function WhyUs() {
    const { t } = useLanguage();

    const features = [
        {
            icon: MapPin,
            title: t('why_us.features.0.title'),
            description: t('why_us.features.0.desc'),
        },
        {
            icon: Wallet,
            title: t('why_us.features.1.title'),
            description: t('why_us.features.1.desc'),
        },
        {
            icon: Headphones,
            title: t('why_us.features.2.title'),
            description: t('why_us.features.2.desc'),
        },
        {
            icon: Award,
            title: t('why_us.features.3.title'),
            description: t('why_us.features.3.desc'),
        },
    ];

    const stats = [
        { icon: Clock, value: '50', label: t('why_us.stats.hours'), isAnimated: true, target: 50 },
        { icon: Smile, value: '100', suffix: '%', label: t('why_us.stats.clients'), isAnimated: true, target: 100, highlighted: true },
        { icon: Zap, value: '7j/7', label: t('why_us.stats.support'), isAnimated: false },
        { icon: ShieldCheck, value: '1 an', label: t('why_us.stats.hosting'), isAnimated: false },
    ];

    return (
        <section className="section why-us">
            <div className="container">
                <div className="why-us-grid">
                    <div className="why-us-content">
                        <span className="section-badge">{t('why_us.badge')}</span>
                        <h2 className="section-title">
                            {t('why_us.title')} <span className="text-gradient">{t('why_us.highlight')}</span>
                        </h2>
                        <p className="section-text">
                            {t('why_us.text')}
                        </p>

                        <div className="features-list">
                            {features.map((feature, index) => {
                                const IconComponent = feature.icon;
                                return (
                                    <div key={index} className="feature-item">
                                        <div className="feature-icon">
                                            <IconComponent />
                                        </div>
                                        <div className="feature-content">
                                            <h4>{feature.title}</h4>
                                            <p>{feature.description}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="why-us-stats">
                        {stats.map((stat, index) => {
                            const IconComponent = stat.icon;
                            return (
                                <div
                                    key={index}
                                    className={`stat-card ${stat.highlighted ? 'highlighted' : ''}`}
                                >
                                    <div className="stat-icon">
                                        <IconComponent />
                                    </div>
                                    <div className="stat-number" data-target={stat.target}>
                                        {stat.isAnimated ? (
                                            <AnimatedCounter target={stat.target} />
                                        ) : (
                                            stat.value
                                        )}
                                    </div>
                                    {stat.suffix && <div className="stat-suffix">{stat.suffix}</div>}
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
