import {
    MessageCircle,
    FileText,
    Code2,
    CheckCircle,
    Rocket
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';

const stepIcons = [
    MessageCircle, FileText, Code2, CheckCircle, Rocket
];

export default function ProcessTimeline() {
    const { t } = useLanguage();

    const stepsData = t('process.steps');
    const steps = stepsData.map((step, index) => ({
        ...step,
        number: index + 1,
        icon: stepIcons[index] || Rocket
    }));

    return (
        <section className="section process-section">
            <div className="container">
                <SectionHeader
                    badge={t('process.badge')}
                    title={t('process.title')}
                    highlight={t('process.highlight')}
                    subtitle={t('process.subtitle')}
                />

                <div className="process-timeline">
                    {steps.map((step, index) => {
                        const IconComponent = step.icon;
                        return (
                            <div
                                key={step.number}
                                className="process-step"
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <div className="step-number">{step.number}</div>
                                <div className="step-icon">
                                    <IconComponent />
                                </div>
                                <h3>{step.title}</h3>
                                <p>{step.description || step.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
