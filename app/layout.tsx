import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Bottle — Modern Water Bottles',
  description: 'Contemporary water bottle solutions with modern appeal. Shop premium hydration products.',
  keywords: 'water bottle, modern bottle, hydration, premium bottle',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <a href="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-indigo-600 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 2h8l1 4H7L8 2z" />
                    <path d="M7 6v14a1 1 0 001 1h8a1 1 0 001-1V6" />
                    <path d="M10 11h4" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-gray-900 tracking-tight">Bottle</span>
              </a>
              <nav className="hidden md:flex items-center gap-8">
                <a href="/" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Home</a>
                <a href="#features" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Features</a>
                <a href="#product" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Shop</a>
              </nav>
              <a href="/checkout" className="btn-primary text-sm py-2 px-5">
                Buy Now
              </a>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-gray-900 text-gray-400 mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 bg-indigo-500 rounded-md flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 2h8l1 4H7L8 2z" />
                      <path d="M7 6v14a1 1 0 001 1h8a1 1 0 001-1V6" />
                      <path d="M10 11h4" />
                    </svg>
                  </div>
                  <span className="text-white font-bold text-lg">Bottle</span>
                </div>
                <p className="text-sm leading-relaxed">Contemporary water bottle solutions crafted for modern lifestyles.</p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/" className="hover:text-indigo-400 transition-colors">Home</a></li>
                  <li><a href="#features" className="hover:text-indigo-400 transition-colors">Features</a></li>
                  <li><a href="/checkout" className="hover:text-indigo-400 transition-colors">Checkout</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Contact</h4>
                <p className="text-sm">support@bottlebrand.com</p>
                <p className="text-sm mt-1">+91 98765 43210</p>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs">
              <p>&copy; {new Date().getFullYear()} Bottle. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}