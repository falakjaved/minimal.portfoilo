import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Falak Javed - Portfolio",
  description: "Minimal & Elegant Portfolio Website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="flex flex-col min-h-screen">
        {/* Navbar */}
        <nav className="w-full border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
            <h1 className="text-xl font-bold">Falak Javed</h1>
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-1 max-w-5xl mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="border-t mt-12 py-6 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Falak Javed. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
