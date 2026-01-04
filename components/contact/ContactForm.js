'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactForm() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        budget: '',
        business: '',
        message: '',
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const validatePhone = (phone) => {
        const cleaned = phone.replace(/\s/g, '');
        return cleaned.length >= 9;
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = t('contact_page.form.errors.name_required');
        } else if (formData.name.trim().length < 2) {
            newErrors.name = t('contact_page.form.errors.name_short');
        }

        if (!formData.email.trim()) {
            newErrors.email = t('contact_page.form.errors.email_required');
        } else if (!validateEmail(formData.email)) {
            newErrors.email = t('contact_page.form.errors.email_invalid');
        }

        if (!formData.phone.trim()) {
            newErrors.phone = t('contact_page.form.errors.phone_required');
        } else if (!validatePhone(formData.phone)) {
            newErrors.phone = t('contact_page.form.errors.phone_invalid');
        }

        if (!formData.message.trim()) {
            newErrors.message = t('contact_page.form.errors.message_required');
        } else if (formData.message.trim().length < 10) {
            newErrors.message = t('contact_page.form.errors.message_short');
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log('Form submitted:', formData);
        setIsSuccess(true);
        setIsLoading(false);

        // Reset form
        setFormData({
            name: '',
            email: '',
            phone: '',
            projectType: '',
            budget: '',
            business: '',
            message: '',
        });

        // Hide success message after 5 seconds
        setTimeout(() => setIsSuccess(false), 5000);
    };

    return (
        <div className="contact-form-wrapper" data-aos="fade-up">
            <div className="form-header">
                <h2>{t('contact_page.form.title')}</h2>
                <p>{t('contact_page.form.desc')}</p>
            </div>

            {isSuccess && (
                <div className="notification notification-success" style={{ marginBottom: '1rem' }}>
                    <div className="notification-content">
                        <span>{t('contact_page.form.success')}</span>
                    </div>
                </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">{t('contact_page.form.name')}</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t('contact_page.form.name_placeholder')}
                        className={errors.name ? 'error' : ''}
                    />
                    {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="email">{t('contact_page.form.email')}</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder={t('contact_page.form.email_placeholder')}
                            className={errors.email ? 'error' : ''}
                        />
                        {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">{t('contact_page.form.phone')}</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder={t('contact_page.form.phone_placeholder')}
                            className={errors.phone ? 'error' : ''}
                        />
                        {errors.phone && <span className="error-message">{errors.phone}</span>}
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="projectType">{t('contact_page.form.project_type')}</label>
                        <select
                            id="projectType"
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                        >
                            <option value="">{t('contact_page.form.project_placeholder')}</option>
                            <option value="vitrine">{t('contact_page.form.project_options.vitrine')}</option>
                            <option value="ecommerce">{t('contact_page.form.project_options.ecommerce')}</option>
                            <option value="reservation">{t('contact_page.form.project_options.reservation')}</option>
                            <option value="portfolio">{t('contact_page.form.project_options.portfolio')}</option>
                            <option value="autre">{t('contact_page.form.project_options.autre')}</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="budget">{t('contact_page.form.budget')}</label>
                        <select
                            id="budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                        >
                            <option value="">{t('contact_page.form.budget_placeholder')}</option>
                            <option value="<2M">{t('contact_page.form.budget_options.low')}</option>
                            <option value="2-4M">{t('contact_page.form.budget_options.mid')}</option>
                            <option value="4-7M">{t('contact_page.form.budget_options.high')}</option>
                            <option value=">7M">{t('contact_page.form.budget_options.very_high')}</option>
                            <option value="unknown">{t('contact_page.form.budget_options.unknown')}</option>
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="business">{t('contact_page.form.activity')}</label>
                    <input
                        type="text"
                        id="business"
                        name="business"
                        value={formData.business}
                        onChange={handleChange}
                        placeholder={t('contact_page.form.activity_placeholder')}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="message">{t('contact_page.form.message')}</label>
                    <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={t('contact_page.form.message_placeholder')}
                        className={errors.message ? 'error' : ''}
                    />
                    {errors.message && <span className="error-message">{errors.message}</span>}
                </div>

                <button
                    type="submit"
                    className={`btn btn-primary btn-lg btn-full ${isLoading ? 'loading' : ''}`}
                    disabled={isLoading}
                >
                    <span className="btn-text">
                        <Send />
                        {t('contact_page.form.submit')}
                    </span>
                    <span className="btn-loader"></span>
                </button>

                <p className="form-note">{t('contact_page.form.note')}</p>
            </form>
        </div>
    );
}
