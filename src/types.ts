/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  duration: string;
  discountBadge?: string;
  popular?: boolean;
  features: string[];
}

export interface AdditionalService {
  id: string;
  name: string;
  description: string;
  priceDetails: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export interface QuickReply {
  id: string;
  label: string;
  action: string;
}
