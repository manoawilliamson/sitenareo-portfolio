'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function PortfolioFilter({ activeFilter, onFilterChange }) {
    const { t } = useLanguage();

    const categories = [
        { id: 'all', label: t('portfolio_page.filters.all') },
        { id: 'vitrine', label: t('portfolio_page.filters.vitrine') },
        { id: 'ecommerce', label: t('portfolio_page.filters.ecommerce') },
        { id: 'reservation', label: t('portfolio_page.filters.reservation') },
        { id: 'portfolio', label: t('portfolio_page.filters.portfolio') },
    ];

    return (
        <div className="portfolio-filter">
            {categories.map((category) => (
                <button
                    key={category.id}
                    className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
                    data-filter={category.id}
                    onClick={() => onFilterChange(category.id)}
                >
                    {category.label}
                </button>
            ))}
        </div>
    );
}
