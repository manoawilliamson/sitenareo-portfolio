'use client';

import {
    Layout,
    ShoppingBag,
    CalendarCheck,
    Briefcase,
    Settings,
    Server
} from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import ServiceCard from '@/components/services/ServiceCard';
import ProcessTimeline from '@/components/services/ProcessTimeline';
import CTASection from '@/components/ui/CTASection';
import { useLanguage } from '@/context/LanguageContext';

const icons = [
    Layout, ShoppingBag, CalendarCheck, Briefcase, Settings, Server
];
const iconColors = [
    'orange', 'green', 'blue', 'purple', 'teal', 'red'
];

export default function ServicesPage() {
    const { t } = useLanguage();

    const servicesData = t('services_page.items');
    const services = servicesData.map((service, index) => ({
        ...service,
        icon: icons[index] || Server,
        iconColor: iconColors[index] || 'red',
        idealFor: {
            label: index === 4 ? t('services_page.ideal_for_label') : (index === 5 ? t('services_page.included_label') : ''),
            tags: service.tags
        }
    }));

    return (
        <>
            <PageHeader
                badge={t('services_page.header.badge')}
                title={t('services_page.header.title')}
                highlight={t('services_page.header.highlight')}
                description={t('services_page.header.desc')}
            />

            <section className="section">
                <div className="container">
                    <div className="services-detailed">
                        {services.map((service) => (
                            <ServiceCard
                                key={service.title}
                                icon={service.icon}
                                iconColor={service.iconColor}
                                title={service.title}
                                intro={service.intro}
                                features={service.features}
                                idealFor={service.idealFor}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <ProcessTimeline />

            <CTASection
                title={t('services_page.cta.title')}
                description={t('services_page.cta.desc')}
                primaryButton={{ text: t('services_page.cta.primary'), href: "/contact", icon: true }}
                secondaryButton={{ text: t('services_page.cta.secondary'), href: "/pricing" }}
            />
        </>
    );
}
