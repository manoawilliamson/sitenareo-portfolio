'use client';

import { Clock, FileText, Globe } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import ContactForm from '@/components/contact/ContactForm';
import ContactInfo from '@/components/contact/ContactInfo';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';

const icons = [Clock, FileText, Globe];

export default function ContactPage() {
    const { t } = useLanguage();

    const faqMiniData = t('contact_page.faq_mini.items');
    const faqMini = faqMiniData.map((item, index) => ({
        ...item,
        icon: icons[index] || Globe
    }));

    return (
        <>
            <PageHeader
                badge={t('contact_page.header.badge')}
                title={t('contact_page.header.title')}
                highlight={t('contact_page.header.highlight')}
                description={t('contact_page.header.desc')}
            />

            <section className="section contact-section">
                <div className="container">
                    <div className="contact-grid">
                        <ContactForm />
                        <ContactInfo />
                    </div>
                </div>
            </section>

            <section className="section faq-mini-section">
                <div className="container">
                    <SectionHeader
                        title={t('contact_page.faq_mini.title')}
                        highlight={t('contact_page.faq_mini.highlight')}
                    />

                    <div className="faq-mini-grid">
                        {faqMini.map((item, index) => {
                            const IconComponent = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="faq-mini-card"
                                    data-aos="fade-up"
                                    data-aos-delay={index * 100}
                                >
                                    <div className="faq-mini-icon">
                                        <IconComponent />
                                    </div>
                                    <h4>{item.title}</h4>
                                    <p>{item.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
}
