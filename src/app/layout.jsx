import WhatsAppButton from "@/components/common/WhatsAppButton";
import Footer from "@/components/nav&footer/footer";
import Navbar from "@/components/nav&footer/navbar";
import { seoMetadata } from "@/data/seoMetadata";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(seoMetadata.site.url),
  title: {
    default: seoMetadata.homepage.title,
    template: `%s | ${seoMetadata.site.name}`
  },
  description: seoMetadata.site.description,
  keywords: seoMetadata.homepage.keywords,
  authors: [{ name: seoMetadata.site.founder }],
  creator: seoMetadata.site.name,
  publisher: seoMetadata.site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: seoMetadata.site.url,
    title: seoMetadata.homepage.openGraph.title,
    description: seoMetadata.homepage.openGraph.description,
    siteName: seoMetadata.site.name,
    images: [
      {
        url: seoMetadata.homepage.openGraph.images[0],
        width: 1200,
        height: 630,
        alt: `${seoMetadata.site.name} - Premium Electrical Solutions in Mohali`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: seoMetadata.homepage.openGraph.title,
    description: seoMetadata.homepage.openGraph.description,
    images: [seoMetadata.homepage.openGraph.images[0]],
  },
  alternates: {
    canonical: seoMetadata.site.url,
  },
  other: {
    'google-site-verification': '', // Add your Google verification code
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0D2C54" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="dark:bg-gray-900 dark:text-white bg-gray-900 text-white">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
