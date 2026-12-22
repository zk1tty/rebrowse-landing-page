import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// Letter (lettervisit.com) loader, exactly as Letter provides it. The key is publishable, not a secret.
const LETTER_SCRIPT = String.raw`(function(w,d){var h=null;try{var c=!(w.navigator&&w.navigator.globalPrivacyControl===true),q=w.lettervisit&&w.lettervisit.q;if(c&&q)for(var i=0;i<q.length;i++)if(q[i]&&q[i][0]==="consent")c=q[i][1]==="granted"||q[i][1]===true;if(c){var l=w.localStorage,p=JSON.parse(l.getItem("lv:vp:"+"lv_pub_02ylzlbsjeavlxn5excfk9aw")||"[]"),u=(location.pathname||"/").replace(/\/{2,}/g,"/").replace(/(.)\/+$/,"$1");if(p.indexOf(u)>=0){w.__lvHeld=1;h=d.createElement("style");h.textContent="html{opacity:0!important}";d.head.appendChild(h)}}}catch(e){}w.__lvReveal=function(){if(h&&h.parentNode)h.parentNode.removeChild(h);h=null};setTimeout(function(){if(h)w.__lvLate=1;w.__lvReveal()},300);var s=d.createElement("script");s.src="https://lettervisit.com/v.js?k=lv_pub_02ylzlbsjeavlxn5excfk9aw";s.async=true;s.setAttribute("data-key","lv_pub_02ylzlbsjeavlxn5excfk9aw");s.onerror=w.__lvReveal;d.head.appendChild(s)})(window,document)`;

export const metadata: Metadata = {
  title: "Rebrowse - Loom for workflow automation",
  description: "F*ck n8n. Just record. Create workflow automation by simply recording.",
  keywords: ["automation", "workflow", "browser recording", "no-code", "productivity", "rebrowse"],
  authors: [{ name: "Norika Kizawa", url: "https://n0ri.com" }],
  creator: "Norika Kizawa",
  metadataBase: new URL("https://www.rebrowse.me"), // Replace with your actual domain
  
  // Open Graph (Facebook, LinkedIn, etc.)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.rebrowse.me", // Replace with your actual domain
    siteName: "Rebrowse",
    title: "Rebrowse - Loom for workflow automation",
    description: "F*ck n8n. Just record! Create workflow automation by simply recording.",
         images: [
       {
         url: "/images/rebrowse-social-card.png",
         width: 1200,
         height: 630,
         alt: "Rebrowse - I will just record vs learning complex automation tools",
       },
     ],
  },
  
  // Twitter Cards
  twitter: {
    card: "summary_large_image",
    site: "@n0rizkitty", // Your Twitter handle
    creator: "@n0rizkitty",
    title: "Rebrowse - Loom for workflow automation",
    description: "F*ck n8n. Just record! Create workflow automation by simply recording.",
         images: ["/images/rebrowse-social-card.png"],
  },
  
  // Favicon and icons
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/rebrowse-logo.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  
  // Additional meta tags
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <head>
        {/* Letter: synchronous on purpose, so A/B variants show from first paint. Keep as a plain script, not next/script. */}
        <script dangerouslySetInnerHTML={{ __html: LETTER_SCRIPT }} />
      </head>
      <body className={`${inter.className} overflow-x-hidden`} suppressHydrationWarning>
        {children}
        
        {/* nori-1 Chat Widget */}
        <Script
          src="https://app.meetchar.ai/widget.js"
          strategy="lazyOnload"
          data-site-id="2c715bb3-6352-4e22-bdc7-f3c25c4d46bb"
          data-api-key="sk_uWrtye6U1EwKiUu5YrO7hDUQRnaBp184"
        />
      </body>
    </html>
  );
}
