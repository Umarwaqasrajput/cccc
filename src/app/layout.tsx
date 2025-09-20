import "./globals.css";
import React from "react";

export const metadata = {
  title: "Sunset Teal Project",
  description: "Fresh Sunset Teal & Coral Futuristic Theme",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🌅 SUNSET TEAL PROJECT 🌅</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Sunset Teal Futuristic Theme</footer>
      </body>
    </html>
  );
}
