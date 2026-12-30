import type { Metadata } from "next";
import { Gabarito, Nunito, Sono } from "next/font/google";
import "./globals.css";

const gabarito = Gabarito({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const sono = Sono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Daksh Shah",
  description:
    "Computer science at Penn State. I build systems where you can check the machine's work.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${gabarito.variable} ${nunito.variable} ${sono.variable} font-sans`}
      >
        <div className="bg-field" aria-hidden="true">
          <div className="bg-grid" />
          <div className="bg-wash bg-wash-a" />
          <div className="bg-wash bg-wash-b" />
          <div className="bg-wash bg-wash-c" />
          <div className="bg-contour" />
          <div className="bg-grain" />
        </div>
        {children}
      </body>
    </html>
  );
}
