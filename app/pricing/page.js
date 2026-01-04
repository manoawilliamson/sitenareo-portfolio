'use client';

import { Split, Smartphone, FileCheck, ShoppingBag, Check, X } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import PricingCard from '@/components/pricing/PricingCard';
import FAQ from '@/components/pricing/FAQ';
import CTASection from '@/components/ui/CTASection';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';

const icons = [Split, Smartphone, FileCheck];

export default function PricingPage() {
    const { t } = useLanguage();

    const plansData = t('pricing_page.plans');
    const pricingPlans = plansData.map((plan, index) => ({
        ...plan,
        badgeColor: index === 1 ? 'green' : (index === 2 ? 'purple' : ''),
        isPopular: index === 1,
        buttonVariant: index === 1 ? 'primary' : 'outline',
        features: [
            ...plan.features.map(f => ({ text: f })),
            ...(plan.features_disabled ? plan.features_disabled.map(f => ({ text: f, disabled: true })) : [])
        ],
        idealFor: plan.ideal
    }));

    const paymentMethodsData = t('pricing_page.payment.methods');
    const paymentMethods = paymentMethodsData.map((method, index) => ({
        ...method,
        icon: icons[index] || FileCheck
    }));

    return (
        <>
            <PageHeader
                badge={t('pricing_page.header.badge')}
                title={t('pricing_page.header.title')}
                highlight={t('pricing_page.header.highlight')}
                description={t('pricing_page.header.desc')}
            />

            <section className="section">
                <div className="container">
                    <div className="pricing-grid">
                        {pricingPlans.map((plan) => (
                            <PricingCard
                                key={plan.name}
                                {...plan}
                            />
                        ))}
                    </div>

                    {/* E-commerce Addon */}
                    <div className="addon-section" data-aos="fade-up">
                        <div className="addon-card">
                            <div className="addon-icon">
                                <ShoppingBag />
                            </div>
                            <div className="addon-content">
                                <h3>{t('pricing_page.ecommerce_addon.title')}</h3>
                                <p>{t('pricing_page.ecommerce_addon.desc')}</p>
                                <ul className="addon-features">
                                    {t('pricing_page.ecommerce_addon.features').map((feature, i) => (
                                        <li key={i}><Check /> {feature}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="addon-price">
                                <span className="price-prefix">{t('pricing_page.labels.starting_from')}</span>
                                <span className="price-amount">2.000.000</span>
                                <span className="price-currency">Ar</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Payment Info */}
            <section className="section payment-section">
                <div className="container">
                    <SectionHeader
                        badge={t('pricing_page.payment.badge')}
                        title={t('pricing_page.payment.title')}
                        highlight={t('pricing_page.payment.highlight')}
                    />

                    <div className="payment-grid">
                        {paymentMethods.map((method, index) => {
                            const IconComponent = method.icon;
                            return (
                                <div
                                    key={method.title}
                                    className="payment-card"
                                    data-aos="fade-up"
                                    data-aos-delay={index * 100}
                                >
                                    <div className="payment-icon">
                                        <IconComponent />
                                    </div>
                                    <h3>{method.title}</h3>
                                    <p style={{ whiteSpace: 'pre-line' }}>{method.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <FAQ />

            <CTASection
                title={t('pricing_page.cta.title')}
                description={t('pricing_page.cta.desc')}
                primaryButton={{ text: t('pricing_page.cta.primary'), href: "/contact", icon: true }}
                secondaryButton={null}
            />
        </>
    );
}
