import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-white">
              <Leaf className="h-8 w-8 text-emerald-500" />
              <span className="font-serif text-2xl font-bold tracking-tight">
                Chanchal
              </span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed">
              Pure Ayurveda, Pure Life. We bring you the ancient wisdom of Ayurveda in its purest form, crafted with natural ingredients for your holistic well-being.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-stone-400 hover:text-emerald-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop" className="hover:text-emerald-500 transition-colors">Shop All</Link></li>
              <li><Link to="/about" className="hover:text-emerald-500 transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-500 transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-emerald-500 transition-colors">FAQ</Link></li>
              <li><Link to="/blog" className="hover:text-emerald-500 transition-colors">Ayurvedic Blog</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop?category=Skincare" className="hover:text-emerald-500 transition-colors">Skincare</Link></li>
              <li><Link to="/shop?category=Haircare" className="hover:text-emerald-500 transition-colors">Haircare</Link></li>
              <li><Link to="/shop?category=Wellness" className="hover:text-emerald-500 transition-colors">Wellness</Link></li>
              <li><Link to="/shop?category=Supplements" className="hover:text-emerald-500 transition-colors">Supplements</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-500 shrink-0" />
                <span>123 Herbal Valley, Ayurveda Street, Wellness City, 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-emerald-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-emerald-500 shrink-0" />
                <span>namaste@chanchal.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-stone-500">
            &copy; {new Date().getFullYear()} Chanchal Ayurveda. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm text-stone-500">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
