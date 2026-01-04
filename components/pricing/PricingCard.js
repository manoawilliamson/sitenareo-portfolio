import Link from 'next/link';
import { Check, X, Lightbulb } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function PricingCard({
    badge,
    badgeColor = '',
    name,
    description,
    price,
    features = [],
    idealFor,
    isPopular = false,
    buttonText,
    buttonVariant = 'outline',
    href = '/contact'
}) {
    const { t } = useLanguage();

    return (
        <div className={`pricing-card ${isPopular ? 'popular' : ''}`} data-aos="fade-up">
            {isPopular && <div className="popular-ribbon">{t('pricing_page.labels.popular')}</div>}

            <div className="pricing-header">
                <span className={`pricing-badge ${badgeColor}`}>{badge}</span>
                <h3 className="pricing-name">{name}</h3>
                <p className="pricing-desc">{description}</p>
            </div>

            <div className="pricing-price">
                <span className="price-prefix">{t('pricing_page.labels.starting_from')}</span>
                <div className="price-amount-wrapper">
                    <span className="price-amount">{price}</span>
                    <span className="price-currency">Ar</span>
                </div>
            </div>

            <ul className="pricing-features">
                {features.map((feature, index) => (
                    <li key={index} className={feature.disabled ? 'disabled' : ''}>
                        {feature.disabled ? <X /> : <Check />}
                        {feature.text}
                    </li>
                ))}
            </ul>

            {idealFor && (
                <div className="pricing-ideal">
                    <Lightbulb />
                    <span>{t('pricing_page.labels.ideal_for')} {idealFor}</span>
                </div>
            )}

            <Link
                href={`${href}?plan=${name.toLowerCase()}`}
                className={`btn btn-${buttonVariant} btn-full`}
            >
                {buttonText || t('pricing_page.labels.choose_plan')}
            </Link>
        </div>
    );
}
