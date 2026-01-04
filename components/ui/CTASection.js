import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export default function CTASection({
    title = "Prêt à lancer votre site web ?",
    description = "Obtenez un devis gratuit et personnalisé en moins de 24h. Discutons de votre projet !",
    primaryButton = { text: "Demander un devis gratuit", href: "/contact", icon: true },
    secondaryButton = { text: "Voir les tarifs", href: "/pricing" }
}) {
    return (
        <section className="section cta-section">
            <div className="container">
                <div className="cta-card">
                    <div className="cta-content">
                        <h2>{title}</h2>
                        <p>{description}</p>
                        <div className="cta-buttons">
                            <Link href={primaryButton.href} className="btn btn-white btn-lg">
                                {primaryButton.icon && <MessageCircle />}
                                {primaryButton.text}
                            </Link>
                            {secondaryButton && (
                                <Link href={secondaryButton.href} className="btn btn-outline-white btn-lg">
                                    {secondaryButton.text}
                                </Link>
                            )}
                        </div>
                    </div>
                    <div className="cta-decoration">
                        <div className="cta-circle"></div>
                        <div className="cta-circle"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
