import type { Metadata } from 'next';
import {
  Space_Grotesk,
  Inter,
  JetBrains_Mono,
} from 'next/font/google';

import './globals.css';

import { ThemeProvider } from '@/components/ThemeProvider';
import ScrollProgress from '@/components/ScrollProgress';
import BackToTop from '@/components/BackToTop';
import CursorGlow from '@/components/CursorGlow';

import { Analytics } from '@vercel/analytics/next';

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = 'https://anmolagarwal.dev';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Anmol Agarwal — Data Analyst & Data Scientist',
    template: '%s · Anmol Agarwal',
  },

  description:
    'Portfolio of Anmol Agarwal, a Data Science graduate specializing in data analysis, machine learning, and Power BI dashboarding.',

  keywords: [
    'Anmol Agarwal',
    'Data Analyst',
    'Data Scientist',
    'Power BI Developer',
    'Machine Learning',
    'Python Developer',
    'Data Science Portfolio',
  ],

  authors: [
    {
      name: 'Anmol Agarwal',
    },
  ],

  creator: 'Anmol Agarwal',

  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Anmol Agarwal — Data Analyst & Data Scientist',
    description:
      'Data Science graduate specializing in data analysis, machine learning, and Power BI dashboarding.',
    siteName: 'Anmol Agarwal Portfolio',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Anmol Agarwal — Data Analyst & Data Scientist',
    description:
      'Data Science graduate specializing in data analysis, machine learning, and Power BI dashboarding.',
  },

  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored || 'dark';

    if (theme === 'light') {
      document.documentElement.classList.add('light');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeInitScript,
          }}
        />
      </head>

      <body
        className={`${display.variable} ${body.variable} ${mono.variable} font-body antialiased bg-base text-ink transition-colors duration-300`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only"
        >
          Skip to content
        </a>

        <ThemeProvider>
          <ScrollProgress />
          <CursorGlow />

          {children}

          <BackToTop />
        </ThemeProvider>

        {/* Vercel Web Analytics */}
        <Analytics />
      </body>
    </html>
  );
}