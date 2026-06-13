/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortfolioItem, Testimonial } from './types.ts';

export const BRAND_NAME = "A Magical Touch";
export const BRAND_TAGLINE = "Crafting Perfection in Every Event.";
export const ADDRESS = "Behind Deoghar Public School, Karnibag B, Deoghar, Jharkhand";
export const PHONE_NUMBER = "+91 9155542345"; // Preformatted for tel: and whatsapp link
export const WHATSAPP_NUMBER = "919155542345"; // For direct api.whatsapp.com link
export const CONTACT_EMAIL = "director@amagicaltouchevents.com";

export const PERFECTION_PROMISE = {
  headline: "The 5.0-Star Promise",
  subheadline: "Perfection isn't a goal; it's our absolute baseline.",
  body: "A perfect 5.0-star rating is not given, it is earned through sleepless devotion to microscopic details. From Deoghar’s most breathtaking, legacy weddings to seamless high-level corporate symposia, we handle every logistics node, every aesthetic touchpoint, and every contingency. You don't just hire planners; you license the freedom to be a guest at your own masterpiece."
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "royal-wed-deoghar",
    title: "The Wedding Collection",
    subtitle: "Sacred Unions & Grand Gazebos",
    category: "wedding",
    image: "/src/assets/images/wedding_banner_1781349947138.jpg",
    description: "A breathtaking palace wedding blending legacy Santhal Pargana traditions with modern regal architecture. From exquisite hand-tied orchid arches to bespoke seating and acoustic luxury direction-sensitive sound alignment.",
    highlights: [
      "Signature 40ft Peach & Crystal Arch",
      "Gourmet fusion catering for 800+ guests",
      "Seamless rain-contingency structural glass domes",
      "Complete bespoke brass visual theme"
    ],
    location: "Satsang Devipur Palace, Deoghar",
    scaleAndVibe: "Royal Heritage / 800 Guests"
  },
  {
    id: "theme-party-lux",
    title: "Theme Parties",
    subtitle: "Immersive Imaginariums & Birthdays",
    category: "party",
    image: "/src/assets/images/theme_party_decor_1781349964488.jpg",
    description: "Whimsical, high-concept, highly immersive birthday celebrations and themed private gatherings. Zero cookie-cutter designs—every backdrop is handcrafted by local visual artists, complete with custom sensory tables.",
    highlights: [
      "Bespoke geometric kinetic backdrop structures",
      "Curated pastel palettes matching fine-art themes",
      "Professional boutique stage setups & custom performance layouts",
      "Custom interactive activity stations tailored for all ages"
    ],
    location: "Karnibag B Private Estate, Deoghar",
    scaleAndVibe: "Contemporary Chic / 120 Guests"
  },
  {
    id: "corporate-exec",
    title: "Corporate Excellence",
    subtitle: "Impeccable Logistics & Visual Panoramas",
    category: "corporate",
    image: "/src/assets/images/corporate_event_1781349980924.jpg",
    description: "Where brand authority matches impeccable structural layout. We direct pristine presentation systems, flawlessly timed hospitality queues, and premium aesthetic layouts suited for elite business stakeholders in Jharkhand.",
    highlights: [
      "High-fidelity professional acoustic systems engineering",
      "Ergonomic modern lounge and conference seating architecture",
      "Interactive digital branding integration across dynamic monitors",
      "VVIP catering and streamlined reception logistics management"
    ],
    location: "Deoghar Tech Summit & Executive Hall",
    scaleAndVibe: "Executive Summit / 250 Delegates"
  }
];

export const REASSURANCES = [
  {
    title: "Absolute 5.0 Rating",
    description: "Every single event we manage is verified with 5-star ratings. Our standard of execution leaves no room for averages."
  },
  {
    title: "In-House Elite Artisans",
    description: "We do not rely on standard sub-contractors. Our sets, drapes, floral architecture, and technical booths are operated entirely by trained project managers."
  },
  {
    title: "Stress-Free Perfection",
    description: "You hold the master vision; we absorb 100% of the friction. From vendor contracts to emergency medical backups, your peace is fully secured."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    clientName: "Dr. Ananya Mishra",
    eventType: "Elite Heritage Wedding",
    rating: 5,
    reviewText: "Planners usually say they have everything handled, but 'A Magical Touch' takes it to a level of science. On my wedding day, a sudden gale started in Deoghar. Within 12 minutes, their backup structures were live, beautiful, and not a single guest even noticed the change. The peach and light red decor looked magical.",
    location: "Karnibag, Deoghar",
    date: "November 2025"
  },
  {
    id: "test-2",
    clientName: "Siddharth Goenka",
    eventType: "Bespoke Golden Gala",
    rating: 5,
    reviewText: "They handled our executive corporate meet followed by a private cocktail party. Flawless timing, sophisticated minimalist lounges, and brilliant coordination. Truly the finest premium planners in Deoghar.",
    location: "Behind Deoghar Public School",
    date: "March 2026"
  },
  {
    id: "test-3",
    clientName: "Rohan & Sneha Verma",
    eventType: "Whimsical Children's Imaginarium",
    rating: 5,
    reviewText: "We wanted something completely different for our children's party. No cheesy themes, just clean modern design, high-quality interactive arts, and custom styling. They designed a gorgeous peach-and-white custom playground that parents are still talking about.",
    location: "Castairs Town, Deoghar",
    date: "February 2026"
  }
];
