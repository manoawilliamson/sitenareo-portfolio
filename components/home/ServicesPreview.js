'use client';

import Link from 'next/link';
import {
    Layout,
    ShoppingBag,
    CalendarCheck,
    Briefcase,
    ArrowRight
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';

export default function ServicesPreview() {
    const { t } = useLanguage();

    const services = [
        {
            icon: Layout,
            iconColor: 'orange',
            title: t('services_preview.items.vitrine.title'),
            description: t('services_preview.items.vitrine.desc'),
        },
        {
            icon: ShoppingBag,
            iconColor: 'green',
            title: t('services_preview.items.ecommerce.title'),
            description: t('services_preview.items.ecommerce.desc'),
        },
        {
            icon: CalendarCheck,
            iconColor: 'blue',
            title: t('services_preview.items.booking.title'),
            description: t('services_preview.items.booking.desc'),
        },
        {
            icon: Briefcase,
            iconColor: 'purple',
            title: t('services_preview.items.portfolio.title'),
            description: t('services_preview.items.portfolio.desc'),
        },
    ];

    return (
        <section className="section services-preview">
            <div className="container">
                <SectionHeader
                    badge={t('services_preview.badge')}
                    title={t('services_preview.title')}
                    highlight={t('services_preview.highlight')}
                    subtitle={t('services_preview.subtitle')}
                />

                <div className="services-grid">
                    {services.map((service, index) => {
                        const IconComponent = service.icon;
                        return (
                            <div
                                key={service.title}
                                className="service-card"
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <div className={`service-icon ${service.iconColor}`}>
                                    <IconComponent />
                                </div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                <Link href="/services" className="card-link">
                                    {t('services_preview.more')} <ArrowRight />
                                </Link>
                            </div>
                        );
                    })}
                </div>

                <div className="section-cta">
                    <Link href="/services" className="btn btn-secondary">
                        {t('services_preview.all_services')}
                        <ArrowRight />
                    </Link>
                </div>
            </div>
        </section>
    );
}
