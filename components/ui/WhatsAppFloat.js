'use client';

import { memo } from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const WhatsAppFloat = () => {
    const { t } = useLanguage();

    return (
        <a
            href="https://wa.me/261388989201"
            className="whatsapp-float"
            aria-label={t('common.whatsapp_aria')}
            target="_blank"
            rel="noopener noreferrer"
        >
            <MessageCircle />
        </a>
    );
};

export default memo(WhatsAppFloat);
