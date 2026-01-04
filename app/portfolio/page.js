'use client';

import { useState } from 'react';
import PageHeader from '@/components/ui/PageHeader';
import PortfolioFilter from '@/components/portfolio/PortfolioFilter';
import PortfolioItem from '@/components/portfolio/PortfolioItem';
import Testimonials from '@/components/portfolio/Testimonials';
import CTASection from '@/components/ui/CTASection';
import { useLanguage } from '@/context/LanguageContext';

export default function PortfolioPage() {
    const { t } = useLanguage();
    const [activeFilter, setActiveFilter] = useState('all');

    const portfolioItemsData = t('portfolio_page.items');
    const categories = ['vitrine reservation', 'vitrine reservation', 'ecommerce', 'portfolio', 'vitrine reservation', 'vitrine portfolio'];
    const urls = ['latabledemada.mg', 'paradiscotier.mg', 'madacrafts.mg', 'rakotozphoto.mg', 'beautyzen.mg', 'consultant-rabe.mg'];
    const mockupTypes = ['restaurant', 'hotel', 'ecommerce', 'photographer', 'salon', 'consultant'];

    const portfolioItems = portfolioItemsData.map((item, index) => ({
        ...item,
        category: categories[index],
        categoryLabel: item.label,
        url: urls[index],
        mockupType: mockupTypes[index]
    }));

    const filteredItems = activeFilter === 'all'
        ? portfolioItems
        : portfolioItems.filter(item => item.category.includes(activeFilter));

    return (
        <>
            <PageHeader
                badge={t('portfolio_page.header.badge')}
                title={t('portfolio_page.header.title')}
                highlight={t('portfolio_page.header.highlight')}
                description={t('portfolio_page.header.desc')}
            />

            <section className="section portfolio-section">
                <div className="container">
                    <PortfolioFilter
                        activeFilter={activeFilter}
                        onFilterChange={setActiveFilter}
                    />

                    <div className="portfolio-grid">
                        {filteredItems.map((item, index) => (
                            <PortfolioItem
                                key={index}
                                {...item}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <Testimonials />

            <CTASection
                title={t('portfolio_page.cta.title')}
                description={t('portfolio_page.cta.desc')}
                primaryButton={{ text: t('portfolio_page.cta.primary'), href: "/contact", icon: true }}
                secondaryButton={{ text: t('portfolio_page.cta.secondary'), href: "/pricing" }}
            />
        </>
    );
}
