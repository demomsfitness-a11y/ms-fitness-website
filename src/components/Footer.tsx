/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dumbbell, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';
import { getWhatsAppLink } from '../utils';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsAppChat = () => {
    window.open(getWhatsAppLink('Hi MS Fitness! I visited your website and would like to chat.'), '_blank');
  };

  return (
    <footer id="main-footer" className="bg-black text-gray-400 border-t border-zinc-950 pt-20 pb-10 relative overflow-hidden">
      {/* Background flare */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-32 bg-red-950/20 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-zinc-900">
          
          {/* Logo & Description */}
          <div className="md:col-span-5 space-y-6">
            <Logo imageClassName="h-16 w-auto" />
            <p className="text-sm font-sans font-light leading-relaxed max-w-sm">
              MS Fitness is New Delhi’s premier premium fitness club. Merging professional bodybuilding resistance zones with executive recovery and styling suites.
            </p>
            <div className="flex items-center space-x-3">
              {/* WhatsApp Link */}
              <button
                id="footer-social-whatsapp"
                onClick={handleWhatsAppChat}
                className="p-2.5 bg-zinc-900 hover:bg-red-600 hover:text-white rounded-lg border border-zinc-800 hover:border-red-500/20 transition-all cursor-pointer"
                title="Chat on WhatsApp"
              >
                <Phone size={18} />
              </button>
              {/* Instagram Link */}
              <a
                id="footer-social-instagram"
                href="https://instagram.com/manavdesignlab"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-zinc-900 hover:bg-red-600 hover:text-white rounded-lg border border-zinc-800 hover:border-red-500/20 transition-all flex items-center justify-center"
                title="Follow on Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest border-l-2 border-red-600 pl-3">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2 text-sm font-sans font-light">
              <li>
                <a href="#home" className="hover:text-red-500 transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-red-500 transition-colors">About Story</a>
              </li>
              <li>
                <a href="#services" className="hover:text-red-500 transition-colors">Services & Spa</a>
              </li>
              <li>
                <a href="#membership" className="hover:text-red-500 transition-colors">Membership Plans</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-red-500 transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest border-l-2 border-red-600 pl-3">
              GET IN TOUCH
            </h4>
            <ul className="space-y-4 text-sm font-sans font-light">
              <li className="flex items-start space-x-3">
                <MapPin size={16} className="text-red-500 mt-1 shrink-0" />
                <span>W/44, Sainik Farm, New Delhi - 110017</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-red-500 shrink-0" />
                <a href={getWhatsAppLink('Hi MS Fitness!')} target="_blank" rel="noreferrer" className="hover:text-red-500 transition-colors">
                  +91 8587882431
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-red-500 shrink-0" />
                <a href="mailto:support@manav.sbs" className="hover:text-red-500 transition-colors">
                  support@manav.sbs
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans font-light text-gray-600">
          <p>© {currentYear} MS Fitness. All rights reserved.</p>
          <div className="flex items-center space-x-2">
            <Dumbbell size={12} className="text-red-600" />
            <span className="font-medium text-gray-500">STRONGER BODY, STRONGER YOU</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
