import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Toaster } from "sonner";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Claudio Schäpper – Frontend Architect",
  description:
    "Senior Frontend Developer crafting scalable, high-performance web applications.",
};

const navLinks = [
  { path: "/skills", label: "Skills" },
  { path: "/projects", label: "Projects" },
  { path: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-black">
        <Navigation />
        <main>{children}</main>
        <footer className="bg-black border-t border-white/10 text-white/60 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-white mb-4">Claudio Schäpper</h3>
                <p className="text-sm">
                  Senior Frontend Developer crafting exceptional digital experiences.
                </p>
              </div>
              <div>
                <h4 className="text-white text-sm mb-4">Quick Links</h4>
                <div className="space-y-2 text-sm">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      href={link.path}
                      className="block hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-white text-sm mb-4">Connect</h4>
                <p className="text-sm">
                  Available for freelance work and interesting projects.
                </p>
              </div>
            </div>
            <div className="pt-8 border-t border-white/10 text-center text-sm">
              <p>&copy; 2026 Claudio Schäpper. All rights reserved.</p>
            </div>
          </div>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}
