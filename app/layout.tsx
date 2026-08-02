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
  title: "Dr. Kuralay | Стоматолог в Астане | Челюстно-лицевой хирург | Ортопед",
  description:
    "Стоматолог в Астане. Лечение кариеса, удаление зубов (простое и сложное), удаление зубов мудрости, иссечение уздечки языка и губы, протезирование зубов, художественная реставрация, профессиональная гигиена полости рта. Dr. Kuralay.",
  keywords: [
    "стоматолог Астана",
    "челюстно-лицевой хирург",
    "ортопедическая стоматология",
    "удаление зубов",
    "удаление зубов мудрости",
    "иссечение уздечки языка",
    "иссечение уздечки губы",
    "протезирование зубов",
    "лечение кариеса",
    "реставрация зубов",
    "Dr. Kuralay"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
