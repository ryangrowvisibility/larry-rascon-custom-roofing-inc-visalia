import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Larry Rascon Custom Roofing | Visalia's Family Roofing Legacy",
  description:
    "70+ years of combined roofing expertise in Visalia and Tulare County. Family-owned, CSLB #921770. Perfect 5-star reviews. Free estimates, financing available, 24-hour emergency service.",
  openGraph: {
    title: "Larry Rascon Custom Roofing | Visalia, CA",
    description:
      "70+ years of family roofing expertise. CSLB #921770. Free estimates, financing, 24/7 emergency. Visalia & Tulare County.",
    images: [
      "https://s3-media0.fl.yelpcdn.com/bphoto/KypF9ervIZixkIcCA47XXQ/l.jpg",
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=Barlow:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RoofingContractor",
              name: "Larry Rascon Custom Roofing Inc",
              description:
                "Family-owned roofing contractor serving Visalia and Tulare County with 70+ years combined experience.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "29725 Rd 158",
                addressLocality: "Visalia",
                addressRegion: "CA",
                postalCode: "93292",
                addressCountry: "US",
              },
              telephone: "(559) 730-6919",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5",
                reviewCount: "8",
              },
              areaServed: ["Visalia, CA", "Tulare County, CA"],
              hasCredential: "CSLB License #921770",
              openingHours: "Mo-Su 00:00-23:59",
              priceRange: "$$",
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
