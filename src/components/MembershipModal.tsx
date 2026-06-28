/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { X, Send, CheckCircle2, Dumbbell, Calendar, MessageSquare, Phone, Mail, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlanName: string;
}

const FITNESS_GOALS = [
  'Weight Loss',
  'Muscle Gain',
  'General Fitness',
  'Strength Training',
  'Body Transformation',
  'Personal Training',
  'Other'
];

const PLANS = [
  'Basic Plan – ₹999 / 1 Month',
  'Standard Plan – ₹3,597 / 6 Months',
  'Premium Plan – ₹5,994 / 12 Months'
];

export default function MembershipModal({ isOpen, onClose, initialPlanName }: MembershipModalProps) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [fitnessGoal, setFitnessGoal] = useState('');
  const [customGoal, setCustomGoal] = useState('');
  const [joiningDate, setJoiningDate] = useState('');
  const [message, setMessage] = useState('');

  // Form errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  
  // Submission success state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');

  // Initialize selected plan when modal opens
  useEffect(() => {
    if (isOpen) {
      // Find matching plan from PLANS array
      const matched = PLANS.find(p => p.toLowerCase().includes(initialPlanName.toLowerCase())) || PLANS[0];
      setSelectedPlan(matched);
      
      // Reset form on open
      setFullName('');
      setPhoneNumber('');
      setEmailAddress('');
      setFitnessGoal('');
      setCustomGoal('');
      setJoiningDate('');
      setMessage('');
      setErrors({});
      setIsSubmitted(false);
      setWhatsappLink('');
    }
  }, [isOpen, initialPlanName]);

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!phoneNumber.trim()) tempErrors.phoneNumber = 'Phone Number is required';
    if (!selectedPlan) tempErrors.selectedPlan = 'Membership Plan is required';
    if (!fitnessGoal) tempErrors.fitnessGoal = 'Fitness Goal is required';
    if (fitnessGoal === 'Other' && !customGoal.trim()) {
      tempErrors.customGoal = 'Please specify your fitness goal';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const finalGoal = fitnessGoal === 'Other' ? customGoal.trim() : fitnessGoal;
    const formattedDate = joiningDate 
      ? new Date(joiningDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
      : 'Not Specified';
    
    const nowStr = new Date().toLocaleString('en-IN', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    // Format final message as requested
    const formattedMessage = `----------------------------------------

🏋️ New Membership Request – MS Fitness

👤 Name: ${fullName.trim()}

📞 Phone: ${phoneNumber.trim()}

📧 Email: ${emailAddress.trim() || 'Not Provided'}

💪 Selected Plan: ${selectedPlan}

🎯 Fitness Goal: ${finalGoal}

📅 Preferred Joining Date: ${formattedDate}

📝 Message:
${message.trim() || 'No message provided'}

🕒 Date & Time:
${nowStr}

----------------------------------------`;

    const encoded = encodeURIComponent(formattedMessage);
    const waUrl = `https://wa.me/918587882431?text=${encoded}`;
    
    setWhatsappLink(waUrl);
    setIsSubmitted(true);

    // Open in a new tab automatically
    window.open(waUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            id="membership-modal-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-10 my-8"
            id="membership-modal-container"
          >
            {/* Header banner decoration */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-red-500 to-red-800" />

            {/* Close Button */}
            <button
              onClick={onClose}
              id="membership-modal-close"
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-zinc-900 rounded-full transition-all cursor-pointer z-20"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Content Area */}
            <div className="p-6 sm:p-8">
              {!isSubmitted ? (
                <>
                  <div className="mb-6 space-y-1">
                    <div className="flex items-center space-x-2 text-red-500 font-mono text-xs uppercase tracking-widest font-bold">
                      <Dumbbell size={14} className="animate-pulse" />
                      <span>SECURE ENROLLMENT</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-tight">
                      Join MS Fitness Lounge
                    </h3>
                    <p className="text-gray-400 font-sans text-xs sm:text-sm font-light">
                      Fill out the details below to initialize your premium membership request.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-4 font-sans" id="membership-enrollment-form">
                    
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                          <User size={16} />
                        </div>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errors.fullName) setErrors(prev => ({ ...prev, fullName: '' }));
                          }}
                          placeholder="e.g. John Doe"
                          className={`w-full bg-zinc-900/80 border text-sm text-white rounded-xl py-3 pl-10 pr-4 outline-none transition-all placeholder-zinc-600 ${
                            errors.fullName ? 'border-red-600 focus:border-red-500' : 'border-zinc-800 focus:border-red-600'
                          }`}
                          id="field-fullname"
                        />
                      </div>
                      {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                    </div>

                    {/* Phone Number & Email (2 columns on bigger screens) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone Number */}
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                            <Phone size={16} />
                          </div>
                          <input
                            type="tel"
                            required
                            value={phoneNumber}
                            onChange={(e) => {
                              setPhoneNumber(e.target.value);
                              if (errors.phoneNumber) setErrors(prev => ({ ...prev, phoneNumber: '' }));
                            }}
                            placeholder="e.g. +91 98765 43210"
                            className={`w-full bg-zinc-900/80 border text-sm text-white rounded-xl py-3 pl-10 pr-4 outline-none transition-all placeholder-zinc-600 ${
                              errors.phoneNumber ? 'border-red-600 focus:border-red-500' : 'border-zinc-800 focus:border-red-600'
                            }`}
                            id="field-phonenumber"
                          />
                        </div>
                        {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5">
                          Email Address
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                            <Mail size={16} />
                          </div>
                          <input
                            type="email"
                            value={emailAddress}
                            onChange={(e) => setEmailAddress(e.target.value)}
                            placeholder="e.g. john@example.com"
                            className="w-full bg-zinc-900/80 border border-zinc-800 text-sm text-white rounded-xl py-3 pl-10 pr-4 outline-none focus:border-red-600 transition-all placeholder-zinc-600"
                            id="field-email"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Selected Plan */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5">
                        Selected Plan <span className="text-red-500">*</span>
                      </label>
                      <select
                        required
                        value={selectedPlan}
                        onChange={(e) => {
                          setSelectedPlan(e.target.value);
                          if (errors.selectedPlan) setErrors(prev => ({ ...prev, selectedPlan: '' }));
                        }}
                        className={`w-full bg-zinc-900 border text-sm text-white rounded-xl py-3 px-4 outline-none transition-all cursor-pointer ${
                          errors.selectedPlan ? 'border-red-600 focus:border-red-500' : 'border-zinc-800 focus:border-red-600'
                        }`}
                        id="field-selectedplan"
                      >
                        <option value="" disabled>Select a plan</option>
                        {PLANS.map((plan) => (
                          <option key={plan} value={plan}>{plan}</option>
                        ))}
                      </select>
                      {errors.selectedPlan && <p className="text-red-500 text-xs mt-1">{errors.selectedPlan}</p>}
                    </div>

                    {/* Fitness Goal Dropdown */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5">
                        Fitness Goal <span className="text-red-500">*</span>
                      </label>
                      <select
                        required
                        value={fitnessGoal}
                        onChange={(e) => {
                          setFitnessGoal(e.target.value);
                          if (errors.fitnessGoal) setErrors(prev => ({ ...prev, fitnessGoal: '' }));
                        }}
                        className={`w-full bg-zinc-900 border text-sm text-white rounded-xl py-3 px-4 outline-none transition-all cursor-pointer ${
                          errors.fitnessGoal ? 'border-red-600 focus:border-red-500' : 'border-zinc-800 focus:border-red-600'
                        }`}
                        id="field-fitnessgoal"
                      >
                        <option value="" disabled>Choose your main objective</option>
                        {FITNESS_GOALS.map((goal) => (
                          <option key={goal} value={goal}>{goal}</option>
                        ))}
                      </select>
                      {errors.fitnessGoal && <p className="text-red-500 text-xs mt-1">{errors.fitnessGoal}</p>}
                    </div>

                    {/* Custom Goal Input (shown only if Fitness Goal is "Other") */}
                    <AnimatePresence>
                      {fitnessGoal === 'Other' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5 mt-1">
                            Specify Your Goal <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={customGoal}
                            onChange={(e) => {
                              setCustomGoal(e.target.value);
                              if (errors.customGoal) setErrors(prev => ({ ...prev, customGoal: '' }));
                            }}
                            placeholder="e.g. Post-pregnancy weight loss, rehab training"
                            className={`w-full bg-zinc-900/80 border text-sm text-white rounded-xl py-3 px-4 outline-none transition-all placeholder-zinc-600 ${
                              errors.customGoal ? 'border-red-600 focus:border-red-500' : 'border-zinc-800 focus:border-red-600'
                            }`}
                            id="field-customgoal"
                          />
                          {errors.customGoal && <p className="text-red-500 text-xs mt-1">{errors.customGoal}</p>}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Preferred Joining Date */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5">
                        Preferred Joining Date
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                          <Calendar size={16} />
                        </div>
                        <input
                          type="date"
                          value={joiningDate}
                          onChange={(e) => setJoiningDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full bg-zinc-900/80 border border-zinc-800 text-sm text-white rounded-xl py-3 pl-10 pr-4 outline-none focus:border-red-600 transition-all cursor-pointer [color-scheme:dark]"
                          id="field-joiningdate"
                        />
                      </div>
                    </div>

                    {/* Message / Notes */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5">
                        Message / Notes
                      </label>
                      <div className="relative">
                        <div className="absolute top-3 left-3 pointer-events-none text-zinc-500">
                          <MessageSquare size={16} />
                        </div>
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="e.g. Any medical conditions, preferred training times, etc."
                          rows={3}
                          className="w-full bg-zinc-900/80 border border-zinc-800 text-sm text-white rounded-xl py-3 pl-10 pr-4 outline-none focus:border-red-600 transition-all placeholder-zinc-600 resize-none"
                          id="field-message"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      id="membership-form-submit"
                      className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-display font-bold text-sm tracking-wider uppercase py-4 rounded-xl shadow-lg shadow-red-900/30 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 mt-6 cursor-pointer"
                    >
                      <span>Proceed to WhatsApp</span>
                      <Send size={16} />
                    </button>
                  </form>
                </>
              ) : (
                /* Success Screen */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-6 font-sans"
                  id="membership-success-screen"
                >
                  <div className="flex justify-center">
                    <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20">
                      <CheckCircle2 size={48} className="animate-bounce" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-black text-white uppercase tracking-tight">
                      Request Generated!
                    </h3>
                    <p className="text-zinc-300 text-sm max-w-sm mx-auto leading-relaxed">
                      Your membership request is ready on WhatsApp. Please tap <strong className="text-white">Send</strong> to complete your membership request.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 text-left space-y-2.5 max-w-md mx-auto text-xs">
                    <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider pb-1 border-b border-zinc-800/80">
                      Summary of Registration
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-zinc-400">Full Name:</span>
                      <span className="text-white col-span-2 font-medium">{fullName}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-zinc-400">Plan:</span>
                      <span className="text-red-400 col-span-2 font-medium">{selectedPlan}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <span className="text-zinc-400">Fitness Goal:</span>
                      <span className="text-white col-span-2 font-medium">
                        {fitnessGoal === 'Other' ? customGoal : fitnessGoal}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      id="membership-reopen-whatsapp"
                      className="flex-1 flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xs tracking-wider uppercase py-3.5 px-6 rounded-xl shadow-lg transition-all"
                    >
                      <span>Open WhatsApp Again</span>
                    </a>
                    
                    <button
                      onClick={onClose}
                      id="membership-success-close"
                      className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 font-display font-bold text-xs tracking-wider uppercase py-3.5 px-6 rounded-xl transition-all cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
