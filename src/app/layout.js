import { Geist, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import '../styles/layers.css';
import 'uireload/styles.css';
import '../styles/tokens.css';
import '../styles/uireload.css';
import '../styles/base.css';
import './not-found.css';
import Providers from '../components/Providers';
import { site } from '../config/site';
import { profile } from '../data/profile';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
});
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });
const fonts = [geist, instrumentSerif, jetbrainsMono].map((font) => font.variable).join(' ');

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${profile.name}` },
  description: site.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  openGraph: {
    type: 'profile',
    firstName: profile.firstName,
    lastName: profile.lastName,
    siteName: profile.name,
    title: site.title,
    description: site.description,
    url: '/',
    locale: site.locale,
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: site.themeColor.light };

/* Sets the saved or the system's theme before the first paint, so that the page does not flash. The key is
   the one of `useTheme`. `data-uir-scheme` is uireload's: only for a saved choice, as `useColorScheme` does. */
const themeScript = `(function () {
  var root = document.documentElement;
  try {
    var stored = localStorage.getItem('pj-theme');
    var saved = stored === 'dark' || stored === 'light';
    var theme = saved ? stored : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    root.setAttribute('data-theme', theme);
    if (saved) root.setAttribute('data-uir-scheme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && theme === 'dark') meta.setAttribute('content', '${site.themeColor.dark}');
  } catch (e) {
    root.setAttribute('data-theme', 'light');
  }
})();`;

const analyticsScript = `window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', '${site.analyticsId}');`;

export default function RootLayout({ children }) {
  return (
    /* `data-theme` is set before React starts, hence `suppressHydrationWarning`. */
    <html lang="en" className={fonts} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* The scroll reveals start hidden. Without JavaScript nothing would show them. */}
        <noscript>
          <style>{`[style*="opacity:0"] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <Providers>
          <div className="app">{children}</div>
        </Providers>
        {process.env.NODE_ENV === 'production' ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`} />
            <Script id="analytics">{analyticsScript}</Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
