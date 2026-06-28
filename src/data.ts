/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MembershipPlan, AdditionalService, GalleryItem } from './types';

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: 999,
    duration: '1 Month',
    features: [
      'Access to Gym Floor & Cardio Zone',
      'Standard Strength Training Equipment',
      'Modern Locker Room & Shower Access',
      'General Trainer Support & Assistance',
      '1 Complimentary Body Assessment',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Plan',
    price: 3597,
    duration: '6 Months',
    discountBadge: '40% OFF',
    popular: true,
    features: [
      'All Basic Plan benefits',
      'Specialized Strength & Power Racks',
      'Customized Monthly Diet Planner',
      '2 Progress Reviews with Head Trainer',
      '10% OFF on Body Massage Rates',
      'Priority Locker Allocation',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: 5994,
    duration: '12 Months',
    discountBadge: '50% OFF',
    features: [
      'All Standard Plan benefits',
      'Unlimited Cardio & Luxury Locker Access',
      'Fully Customized Workout & Diet Blueprint',
      '2 Complimentary 1-Day Body Massages',
      'Unlimited Luxury Steam Bath & Shower Access',
      'Direct WhatsApp Support with Head Coach',
      'VIP Towel & Premium Spa Amenities Access',
    ],
  },
];

export const ADDITIONAL_SERVICES: AdditionalService[] = [
  {
    id: 'massage',
    name: 'Therapeutic Body Massage',
    description: 'Relieve muscle tension, accelerate recovery, and relax your mind in our dedicated tranquil wellness room. Our certified therapists utilize customized pressure and premium organic massage oils.',
    priceDetails: '1 Day: ₹999 | 1 Month: ₹1,500 | 6 Months: ₹1,600',
    image: '/assets/massage.jpg',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Elite Strength Area',
    category: 'Strength',
    image: '/assets/gallery_strength.jpg',
  },
  {
    id: 'gal-2',
    title: 'Advanced Cardio Zone',
    category: 'Cardio',
    image: '/assets/gallery_cardio.jpg',
  },
  {
    id: 'gal-3',
    title: 'Tranquil Massage Room',
    category: 'Recovery',
    image: '/assets/massage.jpg',
  },
];

export const CHATBOT_KNOWLEDGE = {
  timings: 'MS Fitness is open daily to fit your active lifestyle:\n• Monday to Saturday: 5:00 AM - 10:30 PM\n• Sunday: 6:00 AM - 8:00 PM',
  trainers: 'We pride ourselves on our certified coaching staff. Led by elite strength coaches, our team specializes in:\n• Bodybuilding & Muscle Hypertrophy\n• Athletic Conditioning & Powerlifting\n• Weight Loss & Functional Agility\n• Certified Nutritionists for tailored diet sheets',
  contact: '📍 Address: W/44, Sainik Farm, New Delhi - 110017\n📞 Phone/WhatsApp: +91 8587882431\n✉️ Email: support@manav.sbs\n📸 Instagram: @manavdesignlab',
  massage: '💆 Body Massage recovery prices:\n• 1-Day Trial Pass: ₹999\n• 1-Month Unlimited Pass: ₹1,500\n• 6-Month Unlimited Pass: ₹1,600\nAccelerate muscle recovery and eliminate post-workout soreness!',
  trial: 'You can book a free visitor trial pass to experience MS Fitness firsthand. We will schedule a personalized walk-through of our power zones, cardio theaters, and recovery rooms.',
  whatsapp: 'Connect directly with our fitness team on WhatsApp at +91 8587882431 for direct assistance, enrollment details, or coaching queries.',
  plans: 'We offer flexible packages with exceptional value:\n1. Basic Plan: ₹999 / 1 Month\n2. Standard Plan: ₹3,597 / 6 Months (Save 40% OFF)\n3. Premium Plan: ₹5,994 / 12 Months (Save 50% OFF - Best Value!)'
};
