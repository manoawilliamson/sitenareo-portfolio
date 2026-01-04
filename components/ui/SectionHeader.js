export default function SectionHeader({ badge, title, subtitle, highlight }) {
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
        <div className="section-header">
            {badge && <span className="section-badge">{badge}</span>}
            <h2 className="section-title">{renderTitle()}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
    );
}
