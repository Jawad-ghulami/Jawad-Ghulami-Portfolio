import { Newsreader, Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { ContactProvider } from "@/components/layout/ContactModal";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ScrollToTopOnReload from "@/components/layout/ScrollToTopOnReload";
import { site } from "@/data/site";

const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.title}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Full-Stack Web Developer",
    "Web developer portfolio",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Responsive web design",
    "Technical SEO",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: `${site.name} Portfolio`,
    title: `${site.name} | ${site.title}`,
    description: site.description,
    locale: site.locale,
  },
  twitter: {
    card: "summary",
    title: `${site.name} | ${site.title}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F4EC",
};

/*
 * Visitors with JavaScript disabled (everything inside <noscript> is
 * ignored by browsers that run scripts, so none of this affects normal
 * visitors or screen readers):
 *   - animated elements are made visible;
 *   - controls that need JavaScript (menu button, pause buttons) are hidden;
 *   - the header gets a solid background, since the scroll state that
 *     normally sets it needs JavaScript;
 *   - the skills marquee becomes a static, wrapped block: clipping and edge
 *     mask are removed, the track stops moving, the first list wraps into
 *     rows so every skill is visible, and the duplicate list is hidden.
 *     Gutters mirror the container-page helper (20px, 32px from 810px,
 *     48px from 1200px, 90rem maximum width).
 */
const noScriptCss =
  "[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}" +
  "[data-js-only]{display:none!important}" +
  "[data-contact-form]{display:none!important}" +
  "[data-site-header]{background-color:#f8f4ec!important;border-color:#e3dcce!important}" +
  "[data-marquee-mask]{overflow:visible!important;-webkit-mask-image:none!important;mask-image:none!important}" +
  "[data-marquee-track]{width:100%!important;max-width:90rem!important;margin-inline:auto!important;transform:none!important;padding-inline:1.25rem!important}" +
  "@media(min-width:810px){[data-marquee-track]{padding-inline:2rem!important}}" +
  "@media(min-width:1200px){[data-marquee-track]{padding-inline:3rem!important}}" +
  "[data-marquee-copy]{width:100%!important;flex-wrap:wrap!important;row-gap:1rem!important}" +
  "[data-marquee-dupe]{display:none!important}" +
  "[data-marquee-item]{flex-shrink:1!important}" +
  "[data-marquee-word]{white-space:normal!important}";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="type-body min-h-dvh antialiased">
        {/* Start at the top after a refresh (see ScrollToTopOnReload) */}
        <script dangerouslySetInnerHTML={{ __html: '(function(){try{var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="reload"){history.scrollRestoration="manual";if(location.hash){history.replaceState(null,"",location.pathname+location.search)}var t=function(){window.scrollTo({top:0,left:0,behavior:"instant"})};t();window.addEventListener("load",t);setTimeout(t,50)}else{history.scrollRestoration="auto"}}catch(e){}})();' }} />
        <ScrollToTopOnReload />
        <noscript>
          <style>{noScriptCss}</style>
        </noscript>
        <a
          href="#main-content"
          className="type-ui fixed top-4 left-4 z-[100] -translate-y-[200%] rounded-[2px] bg-ink px-4 py-3 text-paper transition-transform duration-200 focus:translate-y-0"
        >
          Skip to content
        </a>
        <ContactProvider>
          <Navbar />

          {/* No-JavaScript navigation for narrow screens. Not rendered at all
              when JavaScript runs, so it can never duplicate the modal menu.
              From 810px the normal desktop navigation is already usable, so
              this list is hidden there (md:hidden). pt-[72px] reserves the
              height of the fixed header. Hrefs are "/#section", so it works
              on every page. */}
          <noscript>
            <nav
              aria-label="Page sections"
              className="border-b border-rule bg-paper pt-[72px] md:hidden"
            >
              <ul className="container-page flex flex-wrap gap-x-6 gap-y-2 py-3">
                {site.nav.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="type-ui text-ink underline decoration-ink/30 underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </noscript>

          {children}
          <Footer />
        </ContactProvider>
      </body>
    </html>
  );
}
