import {
    Utensils,
    Building2,
    Store,
    Scissors,
    Stethoscope,
    GraduationCap,
    Camera,
    Hammer,
    Truck,
    Home,
    Scale,
    PlusCircle
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';

const icons = [
    Utensils, Building2, Store, Scissors, Stethoscope, GraduationCap,
    Camera, Hammer, Truck, Home, Scale, PlusCircle
];

export default function Industries() {
    const { t } = useLanguage();

    // Get the translated items as an array
    const industryNames = t('industries.items');

    const industries = industryNames.map((name, index) => ({
        icon: icons[index] || PlusCircle,
        name: name
    }));

    return (
        <section className="section industries">
            <div className="container">
                <SectionHeader
                    badge={t('industries.badge')}
                    title={t('industries.title')}
                    highlight={t('industries.highlight')}
                />

                <div className="industries-grid">
                    {industries.map((industry) => {
                        const IconComponent = industry.icon;
                        return (
                            <div key={industry.name} className="industry-item">
                                <IconComponent />
                                <span>{industry.name}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
