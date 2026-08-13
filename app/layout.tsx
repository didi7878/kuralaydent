import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
      "Челюстно-лицевой хирург в Астане | Dr. Kuralay | Стоматолог-хирург и ортопед",
  description:
  "Челюстно-лицевой хирург, стоматолог-хирург и ортопед в Астане. Прием взрослых и детей. Лечение кариеса, пульпита и периодонтита, удаление зубов любой сложности, удаление зубов мудрости, протезирование зубов, художественная реставрация, иссечение уздечки языка и губы, удаление доброкачественных образований лица и полости рта.",
  keywords: [
  "Челюстно-лицевой хирург, стоматолог-хирург и ортопед в Астане. Прием взрослых и детей. Лечение кариеса, пульпита и периодонтита, удаление зубов любой сложности, удаление зубов мудрости, протезирование зубов, художественная реставрация, иссечение уздечки языка и губы, удаление доброкачественных образований лица и полости рта.",
    "челюстно-лицевой хирург Астана",
    "ортопед стоматолог Астана",
    "удаление зубов Астана",
    "удаление зубов мудрости Астана",
    "иссечение уздечки языка Астана",
    "иссечение уздечки губы Астана",
    "лечение кариеса Астана",
    "реставрация зубов Астана",
    "коронки Астана",
    "протезирование зубов Астана",
    "Dr. Kuralay",
    "Куралай Алимбаева",
  ],
  alternates: {
  canonical: "https://www.kuralaydent.kz/",
},

openGraph: {
  title:
    "Челюстно-лицевой хирург в Астане | Dr. Kuralay",
  description:
    "Челюстно-лицевой хирург, стоматолог-хирург и ортопед в Астане. Прием взрослых и детей.",
  url: "https://www.kuralaydent.kz/",
  siteName: "Dr. Kuralay",
  locale: "ru_RU",
  type: "website",
  images: [
    {
      url: "https://www.kuralaydent.kz/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "Dr. Kuralay",
    },
  ],
},

twitter: {
  card: "summary_large_image",
  title: "Dr. Kuralay",
  description:
    "Челюстно-лицевой хирург в Астане",
  images: ["https://www.kuralaydent.kz/og-image.jpg"],
},
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dentist",
      "@id": "https://www.kuralaydent.kz/#dentist",
      name: "Kuralay Dent",
      alternateName: "Dr. Kuralay",
      url: "https://www.kuralaydent.kz/",
      telephone: "+77051108473",
      email: "kuralajalimbaeva@gmail.com",
      description:
        "Стоматолог-хирург и ортопед в Астане. Лечение и реставрация зубов, удаление зубов и зубов мудрости, коронки, протезирование и профессиональная гигиена полости рта.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "ул. Ш. Құдайбердіұлы, 44",
        addressLocality: "Астана",
        addressCountry: "KZ",
      },
      areaServed: {
        "@type": "City",
        name: "Астана",
      },
      medicalSpecialty: "Dentistry",
      founder: {
        "@id": "https://www.kuralaydent.kz/#doctor",
      },
      sameAs: ["https://wa.me/77051108473"],
    },
    {
      "@type": "Person",
      "@id": "https://www.kuralaydent.kz/#doctor",
      name: "Куралай Алимбаева",
      jobTitle: "Стоматолог-хирург и ортопед",
      url: "https://www.kuralaydent.kz/",
      worksFor: {
        "@id": "https://www.kuralaydent.kz/#dentist",
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Ортокраниодонтия. От старта до финиша",
          url: "https://www.kuralaydent.kz/certifikate/certificate-1.jpeg",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Имплантология от А до Я",
          url: "https://www.kuralaydent.kz/certifikate/certificate-2.jpeg",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Реконструктивная хирургия с применением 3D-моделирования",
          url: "https://www.kuralaydent.kz/certifikate/certificate-3.jpeg",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.kuralaydent.kz/#website",
      url: "https://www.kuralaydent.kz/",
      name: "Kuralay Dent",
      inLanguage: "ru",
      publisher: {
        "@id": "https://www.kuralaydent.kz/#dentist",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
  <script
    async
    src="https://www.googletagmanager.com/gtag/js?id=AW-18385370279"
  />
  <script
    dangerouslySetInnerHTML={{
      __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'AW-18385370279');
      `,
    }}
  />
</head>
      <body className="min-h-full flex flex-col">
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </body>
    </html>
  );
}