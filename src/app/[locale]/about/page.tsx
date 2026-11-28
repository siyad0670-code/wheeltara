import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';

export const metadata: Metadata = {
  title: 'About WheelTara — Built for Fast, Fair & Private Spins',
  description:
    'Learn about WheelTara, a free, zero-signup, 100% client-side spin wheel and random name picker built by Siyad in Kerala, India.',
  openGraph: {
    title: 'About WheelTara — Free & Private Spin Wheel',
    description:
      'Built by Siyad in Kerala, India. Learn how WheelTara ensures cryptographic fairness and zero-server privacy.',
    images: ['/og-image.jpg'],
  },
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Siyad',
    url: 'https://wheeltara.com',
    homeLocation: {
      '@type': 'Place',
      name: 'Kerala, India',
    },
    sameAs: ['https://github.com/siyad0670-code/wheeltara'],
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
          100% Free • Privacy-First • No Sign-Up
        </span>
        <h1 className="mt-3 text-2xl font-black text-slate-900 sm:text-3xl">
          About WheelTara
        </h1>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
          <p>
            <strong>WheelTara</strong> is a fast, free, no-signup spin the wheel and random name
            picker built for teachers, streamers, event organizers, and everyday decisions across
            6 languages.
          </p>

          <p>
            <strong>Built by Siyad in Kerala, India:</strong> WheelTara started with a simple goal—to
            create a clean, distraction-free random picker that loads instantly on any phone or
            classroom smartboard without forcing users to create accounts or pay for basic features
            like elimination mode or embeds.
          </p>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
            <h2 className="text-base font-extrabold text-slate-900">
              How Our Randomness Works
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Instead of relying on basic pseudo-random math, WheelTara uses your browser's
              native Web Crypto API (<code className="rounded bg-slate-200 px-1 py-0.5 text-xs">window.crypto.getRandomValues()</code>)
              mapped directly to each slice's exact degree arc—making every spin provably fair
              for classroom draws and live giveaways.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-4 sm:p-5">
            <h2 className="text-base font-extrabold text-slate-900">
              Zero-Server Privacy Guarantee
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              WheelTara runs 100% inside your browser and has no backend database. Student names,
              giveaway usernames, and personal lists never leave your device. When you share a wheel,
              your entries are compressed directly inside the URL link.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-4 text-xs text-slate-500">
            <p>
              Questions, feedback, or partnership inquiries? Reach out at{' '}
              <a
                href="mailto:contact@wheeltara.com"
                className="font-semibold text-orange-600 hover:underline"
              >
                contact@wheeltara.com
              </a>
              .
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-3">
              <span>Last updated: November 2026</span>
              <span>•</span>
              <Link href="/" className="font-semibold text-slate-700 hover:text-orange-600">
                Try the Spin Wheel →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}