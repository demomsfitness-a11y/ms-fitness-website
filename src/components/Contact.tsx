/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Clock, Send, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { getWhatsAppLink } from '../utils';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: 'Muscle Gain',
    customMessage: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please provide at least your Name and Phone Number.');
      return;
    }

    const message = `Hi MS Fitness! I am submitting an inquiry via your website:\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• Fitness Goal: ${formData.goal}\n• Message: ${formData.customMessage || 'No extra message'}\n\nPlease contact me regarding membership!`;
    window.open(getWhatsAppLink(message), '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-black border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-red-500 font-mono text-xs uppercase tracking-widest font-semibold font-bold">CONTACT & INQUIRY</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white uppercase">
            VISIT THE TEMPLE OF STRENGTH
          </h2>
          <div className="w-16 h-1 bg-red-600 mx-auto rounded-full" />
          <p className="text-gray-400 font-sans text-base leading-relaxed font-light">
            Have a question about memberships, personal training, grooming, or recovery packages? Fill out the form or reach out directly via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          
          {/* Left Column: Information */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold text-white uppercase tracking-wider">
                CLUB INFO & HOURS
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Feel free to drop by during our operating hours for a guided walk-through of our strength equipment, shaving stations, and massage rooms.
              </p>

              {/* Info Details */}
              <div className="space-y-4 pt-4">
                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-red-950/40 border border-red-900/20 text-red-500 rounded-xl shrink-0 mt-1">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono text-[10px] uppercase tracking-wider block font-bold">ADDRESS</span>
                    <a 
                      href="https://maps.google.com/?q=W/44,+Sainik+Farm,+New+Delhi+-+110017" 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-white font-sans text-sm hover:text-red-500 transition-colors leading-relaxed"
                    >
                      W/44, Sainik Farm, New Delhi - 110017
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-red-950/40 border border-red-900/20 text-red-500 rounded-xl shrink-0 mt-1">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono text-[10px] uppercase tracking-wider block font-bold">WHATSAPP / PHONE</span>
                    <a 
                      href={getWhatsAppLink('Hi MS Fitness!')} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-white font-sans text-sm hover:text-red-500 transition-colors block"
                    >
                      +91 8587882431
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-red-950/40 border border-red-900/20 text-red-500 rounded-xl shrink-0 mt-1">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono text-[10px] uppercase tracking-wider block font-bold">EMAIL ADDRESS</span>
                    <a 
                      href="mailto:support@manav.sbs" 
                      className="text-white font-sans text-sm hover:text-red-500 transition-colors block"
                    >
                      support@manav.sbs
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-red-950/40 border border-red-900/20 text-red-500 rounded-xl shrink-0 mt-1">
                    <Instagram size={18} />
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono text-[10px] uppercase tracking-wider block font-bold">INSTAGRAM HANDLED</span>
                    <a 
                      href="https://instagram.com/manavdesignlab" 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-white font-sans text-sm hover:text-red-500 transition-colors block"
                    >
                      @manavdesignlab
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Gym Hours Block */}
            <div className="bg-zinc-900/40 p-6 rounded-2xl border border-zinc-900 space-y-4">
              <div className="flex items-center space-x-3 text-red-500">
                <Clock size={20} />
                <h4 className="font-display font-bold text-white uppercase tracking-wider">Gym Operating Hours</h4>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm font-sans">
                <div>
                  <span className="text-gray-500 block">MON - SAT</span>
                  <span className="text-white font-semibold">5:00 AM - 10:30 PM</span>
                </div>
                <div>
                  <span className="text-gray-500 block">SUNDAYS</span>
                  <span className="text-white font-semibold">6:00 AM - 8:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:col-span-7 bg-zinc-900/20 border border-zinc-900 rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-950/5 rounded-full filter blur-[80px] pointer-events-none" />
            
            <form onSubmit={handleFormSubmit} className="space-y-6 relative z-10 w-full">
              <div className="space-y-2">
                <h3 className="text-2xl font-display font-black text-white uppercase tracking-wide">
                  SEND AN INQUIRY
                </h3>
                <p className="text-xs text-gray-400 font-light">
                  Submit details here. It generates a pre-filled WhatsApp message for zero friction!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">YOUR NAME *</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 font-sans text-sm focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label htmlFor="contact-phone" className="block text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">PHONE NUMBER *</label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 font-sans text-sm focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Goal Choice */}
              <div className="space-y-2">
                <label htmlFor="contact-goal" className="block text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">FITNESS GOAL</label>
                <select
                  id="contact-goal"
                  name="goal"
                  value={formData.goal}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-3.5 text-white font-sans text-sm focus:outline-none transition-colors"
                >
                  <option value="Muscle Gain">Muscle Gain / Strength</option>
                  <option value="Weight Loss">Weight Loss / Shredding</option>
                  <option value="General Fitness">General Fitness / Health</option>
                </select>
              </div>

              {/* Custom Message */}
              <div className="space-y-2">
                <label htmlFor="contact-msg" className="block text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">ADDITIONAL NOTES / QUESTIONS</label>
                <textarea
                  id="contact-msg"
                  name="customMessage"
                  rows={4}
                  value={formData.customMessage}
                  onChange={handleInputChange}
                  placeholder="How can we help you reach your goals?"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 font-sans text-sm focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                id="contact-submit"
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white font-display font-bold text-sm tracking-wider uppercase py-4 rounded-xl border border-red-500/30 transition-all duration-300 shadow-lg shadow-red-900/20 hover:scale-[1.01] cursor-pointer"
              >
                <MessageSquare size={16} />
                <span>Message on WhatsApp</span>
              </button>
            </form>
          </div>

        </div>

        {/* Map Placeholder or Stylized Map container */}
        <div className="mt-16 rounded-3xl overflow-hidden border border-zinc-900 h-96 relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.748057270381!2d77.1947816150799!3d28.517201782463428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1e1fa4df5c5d%3A0xc6cbdf9f753c162f!2sSainik+Farm%2C+New+Delhi%2C+Delhi+110017!5e0!3m2!1sen!2sin!4v1524310000000" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }} 
            allowFullScreen={false} 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="MS Fitness Sainik Farm Location Map"
          />
          {/* Transparent Overlay on Google map to blend nicely */}
          <div className="absolute top-4 left-4 bg-black/85 backdrop-blur-md px-4 py-2 rounded-xl border border-red-950/40 text-xs font-mono font-bold text-red-500 pointer-events-none">
            📍 SAINIK FARM, NEW DELHI
          </div>
        </div>

      </div>
    </section>
  );
}
