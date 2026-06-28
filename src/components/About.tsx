/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Sparkles, Trophy, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      icon: <Trophy className="text-red-500 w-6 h-6" />,
      title: 'Premium Training Ground',
      description: 'Equipped with professional bodybuilding and powerlifting gear. We don’t compromise on your results.',
    },
    {
      icon: <Sparkles className="text-red-500 w-6 h-6" />,
      title: 'Luxury Amenities',
      description: 'Complement your workouts with our certified Swedish massage therapy room and premium recovery amenities.',
    },
    {
      icon: <Shield className="text-red-500 w-6 h-6" />,
      title: 'Expert Guidance',
      description: 'Get tailored workouts and bespoke nutrition programs from our elite certified coaches dedicated to your success.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Subtle glow background */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-red-900/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl"
            >
              {/* Main Strength Image */}
              <img
                src="/assets/gallery_strength.jpg"
                alt="Strength Area"
                className="w-full h-[450px] object-cover filter brightness-75 hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              {/* Location Tag Overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-red-900/30">
                <div className="flex items-start space-x-3">
                  <MapPin className="text-red-500 mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="text-white font-display font-semibold text-sm">Sainik Farm Club</h4>
                    <p className="text-gray-400 text-xs mt-0.5">W/44, Sainik Farm, New Delhi - 110017</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <span className="text-red-500 font-mono text-xs uppercase tracking-widest font-semibold">ABOUT THE CLUB</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white uppercase">
                STRONGER BODY, STRONGER YOU
              </h2>
              <div className="w-16 h-1 bg-red-600 rounded-full" />
              <p className="text-gray-300 font-sans text-base leading-relaxed font-light">
                At <strong className="text-white font-medium">MS Fitness</strong>, we believe that fitness is a luxury experience that should be met with elite facilities. We have carefully curated an environment that merges intense athletic training with executive relaxation. Located in the heart of Sainik Farm, New Delhi, we provide a premium sanctuary for bodybuilders, powerlifters, and wellness enthusiasts.
              </p>
              <p className="text-gray-400 font-sans text-sm leading-relaxed font-light">
                Whether your goal is rapid weight loss, quality muscle gain, or comprehensive physical health, our state-of-the-art resistance machines, dedicated recovery zones, and certified coaching staff guarantee that your fitness journey is smooth, premium, and highly effective.
              </p>
            </div>

            {/* Core Values / Features */}
            <div className="space-y-6">
              {values.map((val, idx) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex items-start space-x-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-900 hover:border-zinc-800 transition-colors"
                >
                  <div className="p-3 bg-red-950/40 border border-red-900/20 rounded-lg shrink-0">
                    {val.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-display font-semibold text-base">{val.title}</h3>
                    <p className="text-gray-400 text-sm mt-1 leading-relaxed font-light">{val.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
