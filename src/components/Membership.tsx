/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, Flame, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { MEMBERSHIP_PLANS } from '../data';
import MembershipModal from './MembershipModal';

export default function Membership() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState('');

  const handleJoinPlan = (planName: string) => {
    setSelectedPlanName(planName);
    setIsModalOpen(true);
  };

  return (
    <section id="membership" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Background visual element */}
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-red-900/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-red-500 font-mono text-xs uppercase tracking-widest font-semibold font-bold">MEMBERSHIPS</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white uppercase">
            CHOOSE YOUR POWER LEVEL
          </h2>
          <div className="w-16 h-1 bg-red-600 mx-auto rounded-full" />
          <p className="text-gray-400 font-sans text-base leading-relaxed font-light">
            No registration fees or hidden costs. Choose a plan that matches your athletic goals, and unlock elite fitness training in Sainik Farm today.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const isPopular = plan.popular;
            const isPremium = plan.id === 'premium';
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`relative flex flex-col justify-between bg-zinc-900/60 rounded-2xl p-8 border transition-all duration-300 ${
                  isPopular 
                    ? 'border-red-600 shadow-2xl shadow-red-950/20 md:-translate-y-4 bg-gradient-to-b from-red-950/10 via-zinc-900/80 to-zinc-900/60' 
                    : isPremium
                      ? 'border-zinc-800 hover:border-amber-500/30 bg-zinc-900/50'
                      : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/50'
                }`}
              >
                {/* Popular or Savings Badge */}
                {plan.discountBadge && (
                  <span className={`absolute top-4 right-4 inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-display font-black uppercase tracking-wider ${
                    isPremium ? 'bg-amber-500 text-black' : 'bg-red-600 text-white'
                  }`}>
                    {isPopular ? <Flame size={10} /> : <Star size={10} />}
                    <span>{plan.discountBadge}</span>
                  </span>
                )}

                {/* Plan Info */}
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-display font-bold text-white uppercase tracking-wider">
                      {plan.name}
                    </h3>
                    <p className="text-gray-400 font-mono text-[11px] uppercase tracking-widest">
                      COMMERCIAL GYM ACCESS
                    </p>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline space-x-1 py-2 border-y border-zinc-800/80">
                    <span className="text-4xl sm:text-5xl font-display font-black text-white">
                      ₹{plan.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-gray-400 font-sans text-sm font-light">
                      / {plan.duration}
                    </span>
                  </div>

                  {/* Savings note for 6 & 12 months */}
                  {plan.id === 'standard' && (
                    <p className="text-xs text-red-400/80 font-medium">
                      *Save ₹2,397 compared to monthly Basic subscriptions
                    </p>
                  )}
                  {plan.id === 'premium' && (
                    <p className="text-xs text-amber-400/80 font-medium">
                      *Save ₹5,994 compared to monthly Basic subscriptions
                    </p>
                  )}

                  {/* Features List */}
                  <ul className="space-y-3.5 pt-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start space-x-3">
                        <div className={`p-0.5 rounded-full mt-1 shrink-0 ${
                          isPremium ? 'bg-amber-500/10 text-amber-400' : 'bg-red-600/10 text-red-500'
                        }`}>
                          <Check size={14} strokeWidth={3} />
                        </div>
                        <span className="text-gray-300 font-sans text-sm leading-snug font-light">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                 {/* CTA Action Button */}
                <div className="pt-8">
                  <button
                    id={`plan-join-${plan.id}`}
                    onClick={() => handleJoinPlan(plan.name)}
                    className={`w-full flex items-center justify-center space-x-2 font-display font-bold text-sm tracking-wider uppercase py-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                      isPopular
                        ? 'bg-red-600 hover:bg-red-700 text-white border-red-500/20 shadow-lg shadow-red-900/30 hover:scale-[1.02] active:scale-95'
                        : isPremium
                          ? 'bg-zinc-900 hover:bg-amber-500 hover:text-black text-white border-zinc-800 hover:border-amber-500 hover:scale-[1.02] active:scale-95'
                          : 'bg-zinc-950 hover:bg-zinc-900 text-white border-zinc-800 hover:border-zinc-700 active:scale-95'
                    }`}
                  >
                    <span>Join Now</span>
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Pricing Policy Disclaimer */}
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-500 font-sans font-light">
            All subscriptions can be paused once for up to 15 days upon prior request. Fees are non-refundable. Monthly assessments are included.
          </p>
        </div>

      </div>

      <MembershipModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialPlanName={selectedPlanName} 
      />
    </section>
  );
}
