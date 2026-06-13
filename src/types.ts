/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'wedding' | 'party' | 'corporate';
  image: string;
  description: string;
  highlights: string[];
  location: string;
  scaleAndVibe: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  eventType: string;
  rating: number;
  reviewText: string;
  location: string;
  date: string;
}

export interface ConsultationRequest {
  fullName: string;
  phone: string;
  email: string;
  eventType: 'wedding' | 'party' | 'corporate' | 'other';
  eventDate: string;
  guestCount: number;
  additionalDetails?: string;
  urgency: 'low' | 'medium' | 'high';
}

export interface BudgetConfig {
  guestCount: number;
  decorTier: 'exquisite' | 'royal' | 'magical-signature';
  cateringTier: 'gourmet' | 'imperial' | 'none';
  productionTier: 'standard-premium' | 'cinematic' | 'grand-spectacle';
}
