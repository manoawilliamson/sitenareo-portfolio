export default function PortfolioItem({
    category,
    categoryLabel,
    title,
    description,
    tags = [],
    url,
    mockupType = 'restaurant'
}) {
    return (
        <div className="portfolio-item" data-category={category} data-aos="fade-up">
            <div className="portfolio-image">
                <div className="portfolio-mockup">
                    <div className="mockup-browser">
                        <div className="browser-header">
                            <div className="browser-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            <div className="browser-url">{url}</div>
                        </div>
                        <div className={`browser-content ${mockupType}-demo`}>
                            {mockupType === 'restaurant' && (
                                <>
                                    <div className="demo-hero restaurant-bg">
                                        <div className="demo-logo">{title}</div>
                                    </div>
                                    <div className="demo-content">
                                        <div className="demo-section">
                                            <div className="demo-card"></div>
                                            <div className="demo-card"></div>
                                            <div className="demo-card"></div>
                                        </div>
                                    </div>
                                </>
                            )}
                            {mockupType === 'hotel' && (
                                <>
                                    <div className="demo-hero hotel-bg">
                                        <div className="demo-logo">{title}</div>
                                    </div>
                                    <div className="demo-content">
                                        <div className="demo-rooms">
                                            <div className="demo-room"></div>
                                            <div className="demo-room"></div>
                                            <div className="demo-room"></div>
                                        </div>
                                    </div>
                                </>
                            )}
                            {mockupType === 'ecommerce' && (
                                <>
                                    <div className="demo-nav-bar"></div>
                                    <div className="demo-products">
                                        <div className="demo-product"><div className="product-img"></div><div className="product-info"></div></div>
                                        <div className="demo-product"><div className="product-img"></div><div className="product-info"></div></div>
                                        <div className="demo-product"><div className="product-img"></div><div className="product-info"></div></div>
                                        <div className="demo-product"><div className="product-img"></div><div className="product-info"></div></div>
                                    </div>
                                </>
                            )}
                            {mockupType === 'photographer' && (
                                <div className="photo-grid">
                                    <div className="photo-item large"></div>
                                    <div className="photo-item"></div>
                                    <div className="photo-item"></div>
                                    <div className="photo-item"></div>
                                    <div className="photo-item"></div>
                                </div>
                            )}
                            {mockupType === 'salon' && (
                                <>
                                    <div className="demo-hero salon-bg">
                                        <div className="demo-logo">{title}</div>
                                    </div>
                                    <div className="demo-services">
                                        <div className="demo-service"></div>
                                        <div className="demo-service"></div>
                                        <div className="demo-service"></div>
                                    </div>
                                </>
                            )}
                            {mockupType === 'consultant' && (
                                <>
                                    <div className="consultant-header">
                                        <div className="consultant-avatar"></div>
                                        <div className="consultant-info"></div>
                                    </div>
                                    <div className="consultant-services">
                                        <div className="c-service"></div>
                                        <div className="c-service"></div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div className="portfolio-overlay">
                    <div className="overlay-content">
                        <span className="portfolio-category">{categoryLabel}</span>
                        <h3>{title}</h3>
                        <p>{description}</p>
                        <div className="portfolio-tags">
                            {tags.map((tag, index) => (
                                <span key={index}>{tag}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
