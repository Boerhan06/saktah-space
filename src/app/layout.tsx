import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saktah Space — Clean Space, Clear Impact",
  description:
    "Studio kreatif digital berbasis etika Islam. Website cepat dan konten media sosial rapi untuk bisnis yang bertumbuh.",
  icons: {
    icon: "/logosaktah.svg",
  },
  openGraph: {
    title: "Saktah Space — Clean Space, Clear Impact",
    description:
      "Website cepat dan konten media sosial rapi untuk bisnis yang mengutamakan kejelasan & etika.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="min-h-screen bg-[#F1F3EE] text-[#111511] antialiased">
        {children}
      </body>
    </html>
  );
}
