import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Angeline Morales | Portfolio",
  description: "BSIT Student & Developer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-slate-900`}>
        <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
          <h1 className="text-xl font-bold">Angeline Morales</h1>
          <div className="space-x-6">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/projects" className="hover:underline">Projects</Link>
            <Link href="/contact" className="hover:underline">Contacts</Link>
          </div>
        </nav>

        <main>{children}</main>

        <footer className="mt-20 border-t py-10 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div>
              <p className="font-bold">Angeline Morales</p>
              <p className="text-sm text-black-500">Gabi, Cordova</p>
            </div>
            <div>
              <p className="font-bold mb-2">Pages</p>
              <ul className="text-sm space-y-1">
                <li>Home</li><li>About</li><li>Projects</li><li>Contacts</li>
              </ul>
            </div>
            <div>
              <p className="font-bold mb-2">Socials</p>
              <ul className="text-sm space-y-1">
                <li>Instagram</li><li>Facebook</li><li>Github</li>
              </ul>
            </div>
            <div>
              <p className="font-bold mb-2">Resources</p>
              <ul className="text-sm space-y-1">
                <li>YouTube</li><li>W3Schools</li>
              </ul>
            </div>
          </div>
          <p className="text-center text-sm text-black-400">© 2026 Angeline Morales / All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}