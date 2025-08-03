"use client";

import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SessionProvider } from "next-auth/react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-poppins",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Irvine Hospitality Group Inc. </title>
        <meta name="description" content="A global source for hospitality needs." />
        <link rel="icon" href="/logo.png" type="image/png" />
      </head>
      <SessionProvider>
        <body className={`${poppins.variable} font-sans antialiased`}>
          <Header />
          {children}
          <Footer />
        </body>
      </SessionProvider>
    </html>
  );
}
