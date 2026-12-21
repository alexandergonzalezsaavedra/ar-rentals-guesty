import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../globals.css';
import { ProvidersUI } from '../heroproviders';
import { DEFAULT_DESCRIPTION, IS_INDEXABLE, SITE_NAME, SITE_TAGLINE, SITE_URL } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';
import Footer from '@/components/footer/footer';
import ClickBurst from '@/components/effects/ClickBurst';
import CursorFluid from '@/components/effects/CursorFluid';
import SiteCursor from '@/components/effects/SiteCursor';
import CookieConsent from '@/components/consent/CookieConsent';
import TrackingInitializer from '@/components/consent/TrackingInitializer';
import JsonLd from '@/components/seo/JsonLd';
import { siteJsonLd } from '@/lib/structuredData';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// Pages refine this with their own title, description, image and canonical
// URL through pageMetadata(); everything here is the fallback.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} – ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  ...pageMetadata({ locale: 'es_CO' }),
  // Test copies (netlify.app) stay out of search results; see IS_INDEXABLE.
  ...(IS_INDEXABLE ? {} : { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='es'
      // Lets Next switch off the smooth scroll from globals.css while navigating,
      // so a new page opens at its top instead of gliding (and stalling) mid-way.
      data-scroll-behavior='smooth'
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased light text-foreground bg-background`}
    >
      <head>
        <script async src='https://www.googletagmanager.com/gtm.js?id=GTM-MJBK9ND2'></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`,
          }}
        />
        <script async src='https://www.googletagmanager.com/gtm.js?id=GTM-T6PBXKN8'></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
<!-- Meta Pixel Code -->
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '29535145232805079');
fbq('track', 'PageView');
`,
          }}
        />
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=29535145232805079&ev=PageView&noscript=1"
/>
<!-- End Meta Pixel Code -->`,
          }}
        />
      </head>
      <body className='min-h-full flex flex-col'>
        <JsonLd data={siteJsonLd()} />
        <ProvidersUI>
          <ClickBurst />
          <CursorFluid />
          <SiteCursor />
          <CookieConsent />
          <TrackingInitializer />
          {children}
          <footer>
            <Footer />
          </footer>
        </ProvidersUI>
      </body>
    </html>
  );
}
