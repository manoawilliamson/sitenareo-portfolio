'use client';

import { Star } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';

export default function Testimonials() {
    const { t } = useLanguage();

    const testimonialsData = t('testimonials.items');
    const colors = ['orange', 'green', 'purple'];
    const initials = ['JR', 'MR', 'AR'];

    const testimonials = testimonialsData.map((item, index) => ({
        ...item,
        initials: initials[index],
        color: colors[index]
    }));

    return (
        <section className="section testimonials-section">
            <div className="container">
                <SectionHeader
                    badge={t('testimonials.badge')}
                    title={t('testimonials.title')}
                    highlight={t('testimonials.highlight')}
                />

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="testimonial-card"
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="testimonial-stars">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star key={star} />
                                ))}
                            </div>
                            <p className="testimonial-quote">&quot;{testimonial.quote}&quot;</p>
                            <div className="testimonial-author">
                                <div className={`author-avatar ${testimonial.color}`}>
                                    {testimonial.initials}
                                </div>
                                <div className="author-info">
                                    <span className="author-name">{testimonial.author}</span>
                                    <span className="author-business">{testimonial.business}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
