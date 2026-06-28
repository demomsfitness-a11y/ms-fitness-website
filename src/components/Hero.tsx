/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dumbbell, Calendar, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { getWhatsAppLink } from '../utils';

export default function Hero() {
  const handleJoinNow = () => {
    // Scrolls to membership plans
    const element = document.getElementById('membership');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookVisit = () => {
    const message = 'Hi MS Fitness! I saw your website and would like to book a Free Visit and tour of your premium facilities.';
    window.open(getWhatsAppLink(message), '_blank');
  };

  const handleWhatsAppChat = () => {
    const message = 'Hi MS Fitness! I would like to chat with a representative about your programs, timings, and services.';
    window.open(getWhatsAppLink(message), '_blank');
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-20"
    >
      {/* Background Image with Dark & Red Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero_bg.jpg"
          alt="Luxury Gym Interior"
          className="w-full h-full object-cover object-center opacity-40 scale-105 filter blur-[1px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full filter blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center lg:text-left w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Text Content */}
          <div className="lg:col-span-8 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-red-950/60 border border-red-800/40 px-4 py-1.5 rounded-full text-red-500 font-display text-xs font-semibold tracking-wider uppercase"
            >
              <Dumbbell size={14} className="animate-pulse" />
              <span>STRONGER BODY, STRONGER YOU</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tight leading-none text-white uppercase"
            >
              ELEVATE YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-800 drop-shadow-[0_2px_10px_rgba(220,38,38,0.2)]">
                PHYSICAL ELITE
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="max-w-xl text-gray-300 font-sans text-base sm:text-lg leading-relaxed font-light"
            >
              Experience New Delhi’s premier premium fitness club. <strong className="text-white font-medium">MS Fitness</strong> offers luxury state-of-the-art strength zones, high-end wellness recovery services, and world-class guidance to sculpt your ultimate self.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4"
            >
              {/* Join Now */}
              <button
                id="hero-join-now"
                onClick={handleJoinNow}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white font-display font-bold text-sm tracking-wider uppercase px-8 py-4 rounded-full border border-red-500/30 transition-all duration-300 shadow-xl shadow-red-900/30 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Dumbbell size={16} />
                <span>Join Now</span>
              </button>

              {/* Book Visit */}
              <button
                id="hero-book-visit"
                onClick={handleBookVisit}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-zinc-900/90 hover:bg-zinc-800/90 text-white font-display font-bold text-sm tracking-wider uppercase px-8 py-4 rounded-full border border-zinc-800 hover:border-red-600/30 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Calendar size={16} className="text-red-500" />
                <span>Book Free Visit</span>
              </button>

              {/* Chat on WhatsApp */}
              <button
                id="hero-whatsapp-chat"
                onClick={handleWhatsAppChat}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-green-950/20 hover:bg-green-900/20 text-green-500 font-display font-bold text-sm tracking-wider uppercase px-8 py-4 rounded-full border border-green-500/30 hover:border-green-500/50 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <MessageSquare size={16} />
                <span>Chat on WhatsApp</span>
              </button>
            </motion.div>

            {/* High-end features badge list */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="grid grid-cols-3 gap-6 sm:gap-12 pt-8 border-t border-zinc-900 w-full mt-6"
            >
              <div>
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-red-500">Luxury</h4>
                <p className="text-gray-400 text-xs uppercase tracking-widest font-mono">Atmosphere</p>
              </div>
              <div>
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-white">Elite</h4>
                <p className="text-gray-400 text-xs uppercase tracking-widest font-mono">Coaching</p>
              </div>
              <div>
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-white">Advanced</h4>
                <p className="text-gray-400 text-xs uppercase tracking-widest font-mono">Recovery</p>
              </div>
            </motion.div>
          </div>

          {/* Side Design Element / Badge Panel */}
          <div className="hidden lg:col-span-4 lg:flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative p-1 bg-gradient-to-br from-red-600/30 to-zinc-900/80 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="bg-black/95 p-6 rounded-xl flex flex-col items-center space-y-4 max-w-xs text-center border border-zinc-800">
                <img
                  src="/assets/logo.jpg"
                  alt="MS Fitness Emblem"
                  className="w-40 h-40 object-contain rounded-lg shadow-lg filter drop-shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                  referrerPolicy="no-referrer"
                />
                <h3 className="font-display text-lg font-bold text-white tracking-wide uppercase">JOIN THE ELITE</h3>
                <p className="text-xs text-gray-400">
                  Premium Strength • Swedish recovery massage • Steam Rooms
                </p>
                <div className="w-full h-px bg-zinc-900 my-2" />
                <span className="text-red-500 text-sm font-semibold tracking-wide uppercase font-display">Sainik Farm, New Delhi</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
