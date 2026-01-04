'use client';

import dynamic from 'next/dynamic';
import Hero from '@/components/home/Hero';
import { useLanguage } from '@/context/LanguageContext';

// Lazy load components that are below the fold
const ServicesPreview = dynamic(() => import('@/components/home/ServicesPreview'), {
  loading: () => <div style={{ minHeight: '400px' }} />,
});

const WhyUs = dynamic(() => import('@/components/home/WhyUs'), {
  loading: () => <div style={{ minHeight: '400px' }} />,
});

const Industries = dynamic(() => import('@/components/home/Industries'), {
  loading: () => <div style={{ minHeight: '300px' }} />,
});

const CTASection = dynamic(() => import('@/components/ui/CTASection'), {
  loading: () => <div style={{ minHeight: '200px' }} />,
});

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyUs />
      <Industries />
      <CTASection
        title={t('home_cta.title')}
        description={t('home_cta.desc')}
        primaryButton={{ text: t('home_cta.primary'), href: "/contact", icon: true }}
        secondaryButton={{ text: t('home_cta.secondary'), href: "/pricing" }}
      />
    </>
  );
}
