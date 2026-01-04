'use client';

import { useEffect, useRef, useState, useCallback, memo } from 'react';

export function useScrollAnimation(options = {}) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const currentRef = ref.current;
        if (!currentRef) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const delay = parseInt(entry.target.dataset.aosDelay) || 0;
                        
                        if (delay) {
                            setTimeout(() => {
                                requestAnimationFrame(() => {
                                    setIsVisible(true);
                                });
                            }, delay);
                        } else {
                            requestAnimationFrame(() => {
                                setIsVisible(true);
                            });
                        }
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: options.threshold || 0.05,
                rootMargin: options.rootMargin || '0px 0px -10px 0px',
            }
        );

        observer.observe(currentRef);

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
            observer.disconnect();
        };
    }, [options.threshold, options.rootMargin]);

    return { ref, isVisible };
}

// Component that wraps children with scroll animation
const AnimateOnScroll = ({ children, delay = 0, className = '', ...props }) => {
    const { ref, isVisible } = useScrollAnimation();

    return (
        <div
            ref={ref}
            data-aos="fade-up"
            data-aos-delay={delay}
            className={`${className} ${isVisible ? 'aos-animate' : ''}`}
            {...props}
        >
            {children}
        </div>
    );
};

export default memo(AnimateOnScroll);
