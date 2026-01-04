import { Check } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ServiceCard({
    icon: IconComponent,
    iconColor,
    title,
    intro,
    features = [],
    idealFor
}) {
    const { t } = useLanguage();

    return (
        <div className="service-detailed-card" data-aos="fade-up">
            <div className={`service-detailed-icon ${iconColor}`}>
                <IconComponent />
            </div>
            <div className="service-detailed-content">
                <h2>{title}</h2>
                <p className="service-intro">{intro}</p>

                {features.length > 0 && (
                    <div className="service-features">
                        <h4>{t('services_page.what_we_offer')}</h4>
                        <ul>
                            {features.map((feature, index) => (
                                <li key={index}>
                                    <Check />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {idealFor && (
                    <div className="service-ideal">
                        <span className="ideal-label">{idealFor.label || t('services_page.ideal_for_label')}</span>
                        <span className="ideal-tags">{idealFor.tags}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
