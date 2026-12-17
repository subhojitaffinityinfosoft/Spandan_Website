import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "@/app/providers";
import UnitDetailsLoader from "@/components/unitDetailsLoader";
import { Toaster } from "sonner";
import AccountProvider from "@/components/AccountProvider";
import ScrollToTop from "@/components/ScrollToTop";

const ubuntu = localFont({
  src: [
    { path: "./fonts/Ubuntu-Light.woff2", weight: "400" },
    { path: "./fonts/Ubuntu-Regular.woff2", weight: "500" },
    { path: "./fonts/Ubuntu-Medium.woff2", weight: "600" },
    { path: "./fonts/Ubuntu-Bold.woff2", weight: "700" },
  ],
  variable: "--font-ubuntu",
});

export const metadata: Metadata = {
  title: "Spandan Hospital - Healthcare Management",
  description: "Spandan Hospital - Healthcare Management",
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ubuntu.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <AccountProvider>
          {/* <UnitDetailsLoader/> */}
           <ScrollToTop />
          {children}
          <Toaster
          position="top-right"
          richColors
          closeButton
        />
        </AccountProvider>
        </Providers>
        </body>
    </html>
  );
}
