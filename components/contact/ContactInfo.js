'use client';

import {
    MessageCircle,
    Mail,
    MapPin,
    Facebook,
    Instagram,
    Linkedin,
    Clock
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactInfo() {
    const { t } = useLanguage();

    return (
        <div className="contact-info-wrapper" data-aos="fade-up" data-aos-delay="100">
            <div className="contact-info-card">
                <h3>{t('contact_page.info.title')}</h3>

                <div className="contact-method">
                    <div className="method-icon whatsapp">
                        <MessageCircle />
                    </div>
                    <div className="method-content">
                        <span className="method-label">{t('contact_page.info.whatsapp_label')}</span>
                        <a href="https://wa.me/261XXXXXXXX" className="method-value">
                            +261 XX XXX XX XX
                        </a>
                        <p className="method-note">{t('contact_page.info.whatsapp_note')}</p>
                    </div>
                </div>

                <div className="contact-method">
                    <div className="method-icon email">
                        <Mail />
                    </div>
                    <div className="method-content">
                        <span className="method-label">{t('contact_page.info.email_label')}</span>
                        <a href="mailto:contact@sitenareo.mg" className="method-value">
                            contact@sitenareo.mg
                        </a>
                        <p className="method-note">{t('contact_page.info.email_note')}</p>
                    </div>
                </div>

                <div className="contact-method">
                    <div className="method-icon location">
                        <MapPin />
                    </div>
                    <div className="method-content">
                        <span className="method-label">{t('contact_page.info.location_label')}</span>
                        <span className="method-value">{t('contact_page.info.location_value')}</span>
                        <p className="method-note">{t('contact_page.info.location_note')}</p>
                    </div>
                </div>
            </div>

            <div className="contact-social-card">
                <h4>{t('contact_page.info.follow_us')}</h4>
                <div className="social-links-large">
                    <a href="#" className="social-link-large facebook" aria-label="Facebook">
                        <Facebook />
                        <span>Facebook</span>
                    </a>
                    <a href="#" className="social-link-large instagram" aria-label="Instagram">
                        <Instagram />
                        <span>Instagram</span>
                    </a>
                    <a href="#" className="social-link-large linkedin" aria-label="LinkedIn">
                        <Linkedin />
                        <span>LinkedIn</span>
                    </a>
                </div>
            </div>

            <div className="contact-hours-card">
                <h4><Clock /> {t('contact_page.info.availability')}</h4>
                <ul>
                    {t('contact_page.info.hours').map((item, index) => (
                        <li key={index}><span>{item.day}</span><span>{item.time}</span></li>
                    ))}
                </ul>
                <p className="hours-note">{t('contact_page.info.whatsapp_support')}</p>
            </div>
        </div>
    );
}
