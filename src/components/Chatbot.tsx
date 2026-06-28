/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent } from 'react';
import { MessageSquare, X, Send, User, Bot, Dumbbell, Calendar, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getWhatsAppLink } from '../utils';
import { CHATBOT_KNOWLEDGE } from '../data';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  actionButton?: {
    label: string;
    onClick: () => void;
  };
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with a welcome message
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: '💪 Hello! I am Babalu, your MS Fitness Virtual Assistant. Welcome to New Delhi\'s premium temple of strength!\n\nHow can I help you elevate your fitness today? Select one of the options below or type your query.',
        timestamp: new Date(),
      }
    ]);
  }, []);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const quickReplies = [
    { label: 'Membership Plans', value: 'plans' },
    { label: 'Gym Timings', value: 'timings' },
    { label: 'Trainers', value: 'trainers' },
    { label: 'Body Massage Rates', value: 'massage' },
    { label: 'Goal Recommendation', value: 'goals' },
    { label: 'Gallery', value: 'gallery' },
    { label: 'Location & Contact', value: 'contact' },
    { label: 'Book Free Trial', value: 'trial' },
    { label: 'Chat on WhatsApp', value: 'whatsapp' },
  ];

  const triggerBotResponse = (userQuery: string, valueKey?: string) => {
    setIsTyping(true);
    
    // Simulate natural typing delay (600ms - 1000ms)
    setTimeout(() => {
      let replyText = "";
      let actionBtn: Message['actionButton'] = undefined;

      const normalized = userQuery.toLowerCase();

      if (valueKey === 'plans' || normalized.includes('plan') || normalized.includes('price') || normalized.includes('membership') || normalized.includes('fee')) {
        replyText = CHATBOT_KNOWLEDGE.plans;
        actionBtn = {
          label: 'View Plans & Join',
          onClick: () => {
            const element = document.getElementById('membership');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
          }
        };
      } 
      else if (valueKey === 'timings' || normalized.includes('timing') || normalized.includes('hour') || normalized.includes('open') || normalized.includes('close')) {
        replyText = CHATBOT_KNOWLEDGE.timings;
      } 
      else if (valueKey === 'trainers' || normalized.includes('trainer') || normalized.includes('coach') || normalized.includes('diet') || normalized.includes('nutrition')) {
        replyText = CHATBOT_KNOWLEDGE.trainers;
        actionBtn = {
          label: 'Message Head Coach',
          onClick: () => {
            const link = getWhatsAppLink('Hi MS Fitness! I would like to connect with a certified coach or dietitian regarding nutrition & workouts.');
            window.open(link, '_blank');
          }
        };
      } 
      else if (valueKey === 'massage' || normalized.includes('massage') || normalized.includes('spa') || normalized.includes('recovery')) {
        replyText = CHATBOT_KNOWLEDGE.massage;
        actionBtn = {
          label: 'Book Massage on WhatsApp',
          onClick: () => {
            const link = getWhatsAppLink('Hi MS Fitness! I would like to book a therapeutic Body Massage recovery session.');
            window.open(link, '_blank');
          }
        };
      } 
      else if (valueKey === 'gallery' || normalized.includes('gallery') || normalized.includes('photo') || normalized.includes('inside') || normalized.includes('facility')) {
        replyText = '📸 Take a look at our luxury equipment, power zones, and wellness rooms in the Gallery section of our website!';
        actionBtn = {
          label: 'Scroll to Gallery',
          onClick: () => {
            const element = document.getElementById('gallery');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
          }
        };
      } 
      else if (valueKey === 'contact' || normalized.includes('contact') || normalized.includes('address') || normalized.includes('location') || normalized.includes('where') || normalized.includes('email') || normalized.includes('phone') || normalized.includes('sainik farm')) {
        replyText = CHATBOT_KNOWLEDGE.contact;
        actionBtn = {
          label: 'View Map & Contact',
          onClick: () => {
            const element = document.getElementById('contact');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
          }
        };
      } 
      else if (valueKey === 'trial' || normalized.includes('trial') || normalized.includes('free') || normalized.includes('book') || normalized.includes('visit')) {
        replyText = CHATBOT_KNOWLEDGE.trial + '\n\nWould you like to book your free visitor tour and session right now?';
        actionBtn = {
          label: 'Book Free Visit',
          onClick: () => {
            const link = getWhatsAppLink('Hi MS Fitness! I saw your website and would like to book a Free Gym Visit and trial pass.');
            window.open(link, '_blank');
          }
        };
      } 
      else if (valueKey === 'whatsapp' || normalized.includes('whatsapp') || normalized.includes('chat') || normalized.includes('support')) {
        replyText = CHATBOT_KNOWLEDGE.whatsapp;
        actionBtn = {
          label: 'Chat on WhatsApp',
          onClick: () => {
            window.open(getWhatsAppLink('Hi MS Fitness! I have a question about memberships.'), '_blank');
          }
        };
      } 
      else if (valueKey === 'goals' || normalized.includes('goal') || normalized.includes('recommend') || normalized.includes('best plan') || normalized.includes('lose') || normalized.includes('gain') || normalized.includes('fitness')) {
        replyText = '🎯 Select your primary fitness focus area to receive my direct recommendation:\n\n1. Muscle Gain (Strength/Hypertrophy)\n2. Weight Loss (Fat Loss/Shredding)\n3. General Fitness (Health/Longevity)';
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: 'bot',
            text: replyText,
            timestamp: new Date(),
          }
        ]);
        // Add sub-quick replies specifically for goals
        setIsTyping(false);
        return;
      }
      else if (normalized.includes('muscle') || normalized.includes('gain') || normalized.includes('bulk') || normalized.includes('strength') || normalized.includes('hypertrophy')) {
        replyText = '🔥 **Muscle Gain Recommendation**:\n\nTo build quality muscle, we highly recommend our **Standard (6 Months)** or **Premium (12 Months)** plans. \n\nOur Premium Plan (50% OFF - ₹5,994/year) includes:\n• Bespoke training blueprint\n• Specialized strength equipment access\n• Direct WhatsApp coaching support\n• Complimentary muscle recovery massages\n\nWould you like us to register you or connect you with our head coach?';
        actionBtn = {
          label: 'Connect with Coach (WhatsApp)',
          onClick: () => {
            const link = getWhatsAppLink('Hi MS Fitness! I want to join for Muscle Gain training. Please connect me with a coach.');
            window.open(link, '_blank');
          }
        };
      }
      else if (normalized.includes('weight') || normalized.includes('loss') || normalized.includes('fat') || normalized.includes('shred') || normalized.includes('lean') || normalized.includes('cardio')) {
        replyText = '⚡ **Weight Loss & Shredding Recommendation**:\n\nFor effective, long-term fat burning, consistency is key! Our **Standard Plan (6 Months - 40% OFF - ₹3,597)** is the perfect choice.\n\nIncluded features:\n• Custom fat-loss diet sheet\n• Cardio zone access\n• Monthly progress reviews\n\nWould you like to book a free trial visit to discuss your weight loss goals?';
        actionBtn = {
          label: 'Book Weight Loss Consultation',
          onClick: () => {
            const link = getWhatsAppLink('Hi MS Fitness! I want to consult for Weight Loss / Fat Shredding program. Please guide me!');
            window.open(link, '_blank');
          }
        };
      }
      else if (normalized.includes('general') || normalized.includes('toning') || normalized.includes('health') || normalized.includes('longevity')) {
        replyText = '🌟 **General Fitness & Toning Recommendation**:\n\nFor overall conditioning and active living, our **Basic Plan (1 Month - ₹999)** is a fantastic starter package!\n\nIf you want custom dieting guidance, consider the **Standard Plan**.\n\nLet\'s get you scheduled for a free walkthrough of our facility!';
        actionBtn = {
          label: 'Inquire on WhatsApp',
          onClick: () => {
            const link = getWhatsAppLink('Hi MS Fitness! I would like to learn about memberships for general health and conditioning.');
            window.open(link, '_blank');
          }
        };
      }
      else {
        replyText = "Thank you for reaching out! I've noted your query.\n\nSince I operate locally, the best way to get a full answers, customizable plans, and enrollments is to connect directly with our support desk on WhatsApp.";
        actionBtn = {
          label: 'Connect with Support Desk',
          onClick: () => {
            window.open(getWhatsAppLink(`Hi MS Fitness! I have an inquiry: "${userQuery}"`), '_blank');
          }
        };
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'bot',
          text: replyText,
          timestamp: new Date(),
          actionButton: actionBtn,
        }
      ]);
      setIsTyping(false);
    }, 800);
  };

  const handleSendMessage = (e?: FormEvent, customText?: string, valueKey?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputText('');

    triggerBotResponse(textToSend, valueKey);
  };

  const handleQuickReplyClick = (reply: { label: string, value: string }) => {
    handleSendMessage(undefined, reply.label, reply.value);
  };

  return (
    <div id="babalu-ai-chatbot" className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* Expandable Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chatbot-window"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-[350px] sm:w-[400px] h-[550px] bg-zinc-950 border border-zinc-800 rounded-3xl flex flex-col overflow-hidden shadow-2xl shadow-red-950/20"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-red-700 to-red-900 px-5 py-4 flex items-center justify-between border-b border-red-950/50">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-black/40 rounded-xl text-white relative">
                  <Dumbbell size={18} className="animate-pulse" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-zinc-950" />
                </div>
                <div>
                  <h4 className="font-display font-black text-white text-sm uppercase tracking-wider">
                    Babalu AI
                  </h4>
                  <span className="text-[10px] text-red-200/90 font-mono tracking-widest font-semibold block mt-0.5">
                    MS FITNESS COMPANION
                  </span>
                </div>
              </div>

              {/* Close Button */}
              <button
                id="chatbot-close-btn"
                onClick={() => setIsOpen(false)}
                className="text-red-200 hover:text-white p-1.5 hover:bg-black/20 rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-grow overflow-y-auto p-5 space-y-4 bg-black/60 custom-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {/* Bot Avatar */}
                  {msg.sender === 'bot' && (
                    <div className="p-1.5 bg-red-950/50 border border-red-900/30 text-red-500 rounded-lg shrink-0 mt-0.5">
                      <Bot size={14} />
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div className="max-w-[80%] flex flex-col space-y-2">
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap font-light ${
                        msg.sender === 'user'
                          ? 'bg-red-600 text-white rounded-tr-none'
                          : 'bg-zinc-900 text-gray-200 border border-zinc-800/80 rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Action Button inside bubble if available */}
                    {msg.sender === 'bot' && msg.actionButton && (
                      <button
                        onClick={msg.actionButton.onClick}
                        className="self-start text-xs font-display font-bold text-red-500 hover:text-white bg-red-950/20 hover:bg-red-600 border border-red-900/30 hover:border-red-600 px-3 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-1"
                      >
                        <Sparkles size={12} />
                        <span>{msg.actionButton.label}</span>
                      </button>
                    )}
                  </div>

                  {/* User Avatar */}
                  {msg.sender === 'user' && (
                    <div className="p-1.5 bg-zinc-800 text-zinc-400 rounded-lg shrink-0 mt-0.5">
                      <User size={14} />
                    </div>
                  )}
                </div>
              ))}

              {/* Bot Typing Indicator */}
              {isTyping && (
                <div className="flex items-start gap-2.5 justify-start">
                  <div className="p-1.5 bg-red-950/50 border border-red-900/30 text-red-500 rounded-lg shrink-0 mt-0.5">
                    <Bot size={14} />
                  </div>
                  <div className="bg-zinc-900 border border-zinc-800/80 rounded-2xl rounded-tl-none px-4 py-3 flex items-center space-x-1">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies Carousel */}
            <div className="px-4 py-3 border-t border-zinc-900/80 bg-zinc-950 flex gap-2 overflow-x-auto whitespace-nowrap custom-scrollbar shrink-0">
              {quickReplies.map((reply) => (
                <button
                  id={`quick-reply-${reply.value}`}
                  key={reply.value}
                  onClick={() => handleQuickReplyClick(reply)}
                  className="px-3.5 py-1.5 bg-zinc-900 hover:bg-red-950/30 text-gray-400 hover:text-red-500 font-display font-semibold text-[10px] uppercase tracking-wider rounded-full border border-zinc-800 hover:border-red-950/40 transition-all cursor-pointer shrink-0"
                >
                  {reply.label}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => handleSendMessage(e)}
              className="p-4 border-t border-zinc-900 bg-zinc-950 flex gap-2 items-center"
            >
              <input
                type="text"
                id="chatbot-input-field"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask Babalu something..."
                className="flex-grow bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-600 font-sans focus:outline-none transition-colors"
              />
              <button
                type="submit"
                id="chatbot-send-btn"
                className="p-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl border border-red-500/10 transition-colors cursor-pointer"
                title="Send Message"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bubble Button */}
      <motion.button
        id="chatbot-bubble-btn"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center p-4 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-full border border-red-500/30 shadow-2xl shadow-red-950/40 hover:from-red-500 hover:to-red-700 cursor-pointer relative group"
        title="Chat with Babalu AI"
      >
        <MessageSquare size={24} />
        {/* Hot badge or tooltip */}
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
        <span className="absolute right-14 bg-zinc-900 border border-zinc-800 text-white text-[10px] font-display font-semibold uppercase tracking-wider px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
          Chat with Babalu AI
        </span>
      </motion.button>

    </div>
  );
}
