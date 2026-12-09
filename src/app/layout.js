import localFont from 'next/font/local';
import '@/styles/base.css';
import '@/styles/chrome.css';
import '@/styles/sections.css';
import '@/styles/components.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import PoliciesDialog from '@/components/PoliciesDialog';
import WhatsAppFloat from '@/components/WhatsAppFloat';

// Font 1: Belleza, a flared humanist sans matching the logo's lettering (open licence, self-hosted).
const belleza = localFont({
  src: '../fonts/Belleza-Regular.woff2',
  weight: '400',
  variable: '--font-belleza',
  display: 'swap',
  fallback: ['Optima', 'Candara', 'sans-serif'],
});
// Font 2: Open Sans, the original site's body font (variable, latin subset).
const openSans = localFont({
  src: '../fonts/OpenSans-Variable.woff2',
  weight: '300 800',
  variable: '--font-open',
  display: 'swap',
  fallback: ['Segoe UI', 'sans-serif'],
});

export const metadata = {
  metadataBase: new URL('https://yinyogatherapytraining.com'),
  title: { default: 'Yin Yoga Teacher Training | Yin Yoga Therapy®', template: '%s | Yin Yoga Therapy® Training' },
  description:
    'Yin Yoga Therapy® teacher trainings in Bali, India, Thailand and Sri Lanka: 65, 100 and 200 hour Yoga Alliance programs integrating Yin Yoga, TCM, meridians, acupressure, breathwork, bodywork, Ayurveda, Yoga Nidra, aromatherapy and sound healing.',
};

export const viewport = { themeColor: '#fbede8' };

// Runs before paint: enables the motion start states only when JS + motion are allowed,
// with a hard failsafe in case the motion script never starts.
const preload = `(function(){try{
if('scrollRestoration' in history)history.scrollRestoration='manual';
var d=document.documentElement;
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');
setTimeout(function(){if(!window.__motionReady){d.classList.add('motion-done');}},2500);}
}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${belleza.variable} ${openSans.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preload }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <PoliciesDialog />
        <Motion />
      </body>
    </html>
  );
}
