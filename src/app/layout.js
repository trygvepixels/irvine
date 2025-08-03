"use client"
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
 import { SessionProvider } from "next-auth/react";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400"], // Only 400 weight included
  variable: "--font-poppins",
});

 
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <link rel="icon" href="/my-app/public/logo.png" />
              <SessionProvider>

      <body className={`${poppins.variable} font-sans antialiased`}>
        <Header />
        {children}
        <Footer/>


      </body>
              </SessionProvider>

    </html>
  );
}
