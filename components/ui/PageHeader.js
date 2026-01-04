import Image from 'next/image';

export default function PageHeader({ badge, title, highlight, description }) {
    // Parse title to wrap highlight text
    // Parse title to wrap highlight text
    const renderTitle = () => {
        if (!highlight) return title;

        // Escape special characters in highlight string for regex
        const escapedHighlight = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${escapedHighlight})`, 'gi');
        const parts = title.split(regex);

        if (parts.length === 1) return title;

        return (
            <>
                {parts.map((part, index) =>
                    regex.test(part) ? (
                        <span key={index} className="text-gradient">{part}</span>
                    ) : (
                        <span key={index}>{part}</span>
                    )
                )}
            </>
        );
    };

    return (
        <section className="page-header">
            <div className="hero-bg">
                <div className="hero-overlay"></div>
            </div>
            <div className="container">
                <div className="page-header-content">
                    {badge && <span className="section-badge">{badge}</span>}
                    <h1>{renderTitle()}</h1>
                    {description && <p>{description}</p>}
                </div>
            </div>
        </section>
    );
}
