/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { ADDITIONAL_SERVICES } from '../data';
import { getWhatsAppLink } from '../utils';

export default function Services() {
  const handleServiceInquiry = (serviceName: string) => {
    const message = `Hi MS Fitness! I am interested in your "${serviceName}" service and would like to learn more or book a session.`;
    window.open(getWhatsAppLink(message), '_blank');
  };

  return (
    <section id="services" className="py-24 bg-black border-t border-zinc-900 relative overflow-hidden">
      {/* Background graphic */}
      <div className="absolute left-0 top-1/4 w-80 h-80 bg-red-950/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-red-500 font-mono text-xs uppercase tracking-widest font-semibold">EXECUTIVE LUXURY</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white uppercase">
            ADDITIONAL SERVICES & WELLNESS
          </h2>
          <div className="w-16 h-1 bg-red-600 mx-auto rounded-full" />
          <p className="text-gray-400 font-sans text-base leading-relaxed font-light">
            MS Fitness is more than just raw training; we are a complete wellness sanctuary. Complement your workouts with our state-of-the-art recovery and grooming facilities.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {ADDITIONAL_SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group flex flex-col bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-900 hover:border-red-900/30 transition-all duration-300 shadow-xl"
            >
              {/* Image Container with Hover Effect */}
              <div className="relative h-72 w-full overflow-hidden shrink-0">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                
                {/* Accent Icon */}
                <div className="absolute top-6 left-6 p-3 bg-red-600 text-white rounded-xl shadow-lg border border-red-500/20">
                  <Sparkles size={20} />
                </div>
              </div>

              {/* Text Content */}
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="text-2xl font-display font-bold text-white tracking-wide group-hover:text-red-500 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-gray-400 font-sans text-sm leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-900/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  {/* Pricing Details */}
                  <div className="space-y-1">
                    <span className="text-gray-500 font-mono text-[10px] uppercase tracking-wider block font-bold">PRICING</span>
                    <span className="text-red-500 font-display font-bold text-sm block tracking-wide">
                      {service.priceDetails}
                    </span>
                  </div>

                  {/* Inquiry Button */}
                  <button
                    id={`service-btn-${service.id}`}
                    onClick={() => handleServiceInquiry(service.name)}
                    className="flex items-center justify-center space-x-2 bg-zinc-900 hover:bg-red-950/30 text-white hover:text-red-500 font-display font-semibold text-xs tracking-wider uppercase px-5 py-3 rounded-xl border border-zinc-800 hover:border-red-950/40 transition-all duration-200 cursor-pointer shrink-0"
                  >
                    <MessageSquare size={14} />
                    <span>Inquire / Book</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-gradient-to-r from-red-950/30 via-zinc-950 to-zinc-950 p-8 rounded-2xl border border-red-950/20 text-center md:text-left flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <h4 className="text-white font-display text-lg font-bold uppercase tracking-wide">Want to combine services with your workout?</h4>
            <p className="text-gray-400 text-sm font-light">Ask our support team on WhatsApp about custom wellness memberships!</p>
          </div>
          <button
            id="services-whatsapp-custom"
            onClick={() => handleServiceInquiry('Custom Wellness Package')}
            className="w-full md:w-auto flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-display font-bold text-xs tracking-widest uppercase px-6 py-3.5 rounded-full border border-red-500/20 transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          >
            <MessageSquare size={14} />
            <span>Chat Custom Packages</span>
          </button>
        </div>

      </div>
    </section>
  );
}
