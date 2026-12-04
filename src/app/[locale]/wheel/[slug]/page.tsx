import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import {
  WHEELS,
  WHEEL_PRESETS,
  WHEEL_RELATED,
  WHEEL_RICH_EN,
} from '@/data/wheels';
import { Link } from '@/i18n/navigation';
import { WheelWorkspace } from '@/components/WheelWorkspace';
import { AdSlot } from '@/components/AdSlot';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

const SITE_URL = 'https://wheeltara.com';

const WHEEL_ICONS: Record<string, string> = {
  'yes-or-no': '✅',
  'yes-no-maybe': '🤔',
  'what-to-eat': '🍕',
  'classroom-name-picker': '🎓',
  'random-team-generator': '👥',
  'giveaway-winner-picker': '🎁',
  'truth-or-dare': '🔥',
  'random-number-1-100': '💯',
  'random-number-1-10': '🔢',
  'prize-wheel': '🏆',
  'decision-wheel': '🎯',
  'movie-picker': '🎬',
  'chore-wheel': '🧹',
  'random-letter-picker': '🔤',
  'workout-picker': '💪',
  'spin-the-wheel-game': '🎮',
  'spin-winner-game': '🏅',
  'spin-wheel-online': '🌐',
  'color-picker-wheel': '🎨',
  'country-picker-wheel': '🌍',
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    WHEELS.map((wheel) => ({ locale, slug: wheel.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const wheel = WHEELS.find((w) => w.slug === slug);
  if (!wheel) notFound();

  const t = await getTranslations({ locale, namespace: `Wheels.${slug}` });
  const title = t('title');
  const description = t('description');
  const canonicalUrl = `${SITE_URL}/${locale}/wheel/${slug}/`;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/wheel/${slug}/`,
      languages: {
        ...Object.fromEntries(
          routing.locales.map((l) => [l, `/${l}/wheel/${slug}/`])
        ),
        'x-default': `/en/wheel/${slug}/`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'WheelTara',
      type: 'website',
      images: [`${SITE_URL}/og-image.jpg`],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}/og-image.jpg`],
    },
  };
}

export default async function NicheWheelPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const wheel = WHEELS.find((w) => w.slug === slug);
  if (!wheel) notFound();

  setRequestLocale(locale);

  const tWheel = await getTranslations({ locale, namespace: `Wheels.${slug}` });
  const tUI = await getTranslations({ locale, namespace: 'UI' });
  const messages = (await getMessages()) as {
    Wheels: Record<string, { h1: string; items: string[]; faqs: Array<{ q: string; a: string }> }>;
  };

  const wheelData = messages.Wheels[slug];
  const richContent = locale === 'en' ? WHEEL_RICH_EN[slug] : undefined;
  const presets = WHEEL_PRESETS[slug];
  const relatedSlugs = WHEEL_RELATED[slug] || [];
  const allFaqs = richContent ? richContent.faqs : wheelData.faqs;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'WheelTara', item: `${SITE_URL}/${locale}/` },
      { '@type': 'ListItem', position: 2, name: wheelData.h1, item: `${SITE_URL}/${locale}/wheel/${slug}/` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="mx-auto max-w-6xl px-3 pb-20 pt-3 sm:px-4 sm:py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mb-3 text-center sm:mb-6">
        <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-4xl">
          <span className="mr-2">{WHEEL_ICONS[slug] || '🎡'}</span>
          {tWheel('h1')}
        </h1>
        <p className="mx-auto mt-1 text-xs font-medium text-slate-500 sm:text-sm">
          {tWheel('description')}
        </p>
      </div>

      <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-slate-200" />}>
        <WheelWorkspace initialItems={wheelData.items} locale={locale} presets={presets} />
      </Suspense>

      <AdSlot variant="banner" />

      {/* Guide, Rich Content & Collapsible FAQ */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8">
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">{tWheel('guide')}</p>

        {richContent && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {richContent.useCases.map((uc, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <h2 className="text-sm font-bold text-slate-900">{uc.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">{uc.body}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-4">
              <h2 className="text-sm font-bold text-orange-900">Pro Tips</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs text-slate-700 sm:text-sm">
                {richContent.proTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-6 space-y-2">
          {allFaqs.map((faq, idx) => (
            <details
              key={idx}
              className="group rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-slate-900">
                <span>{faq.q}</span>
                <span className="text-orange-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>

        <p className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
          100% client-side randomness via <code className="font-mono">crypto.getRandomValues()</code> · Zero server storage ·{' '}
          <Link href="/about" className="font-semibold text-orange-600 hover:underline">
            How WheelTara works
          </Link>
        </p>
      </section>

      {/* Related / Popular Wheels */}
      <section id="tools" className="mt-10 scroll-mt-20">
        <h2 className="mb-4 text-lg font-extrabold text-slate-900">{tUI('allWheels')}</h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
          {[
            ...WHEELS.filter((w) => relatedSlugs.includes(w.slug)),
            ...WHEELS.filter((w) => w.slug !== slug && !relatedSlugs.includes(w.slug)),
          ].map((other) => (
            <Link
              key={other.slug}
              href={`/wheel/${other.slug}`}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 transition hover:border-orange-400 hover:shadow-sm"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg">
                {WHEEL_ICONS[other.slug] || '🎡'}
              </span>
              <span className="truncate text-sm font-bold text-slate-900">
                {messages.Wheels[other.slug]?.h1}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}