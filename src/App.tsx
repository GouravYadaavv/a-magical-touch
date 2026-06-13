/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Mail, 
  Star, 
  Menu, 
  X, 
  ExternalLink, 
  ShieldCheck, 
  Check, 
  Sparkles, 
  ArrowUpRight,
  ArrowRight,
  Sparkle
} from 'lucide-react';

import BookingModal from './components/BookingModal.tsx';
import Portfolio from './components/Portfolio.tsx';
import TrustSection from './components/TrustSection.tsx';
import BudgetEstimator from './components/BudgetEstimator.tsx';
import ReviewSection from './components/ReviewSection.tsx';

import { 
  BRAND_NAME, 
  BRAND_TAGLINE, 
  ADDRESS, 
  PHONE_NUMBER, 
  WHATSAPP_NUMBER, 
  CONTACT_EMAIL 
} from './data.ts';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInitialType, setModalInitialType] = useState<'wedding' | 'party' | 'corporate' | 'other'>('wedding');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll event for sticky navigation branding
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openConsultationWithParams = (params: {
    type: 'wedding' | 'party' | 'corporate' | 'other';
    guestCount: number;
    vibe: string;
  }) => {
    setModalInitialType(params.type);
    setIsModalOpen(true);
  };

  const triggerGeneralConsultation = () => {
    setModalInitialType('wedding');
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-zinc-800 font-sans selection:bg-orange-100 selection:text-orange-900 overflow-x-hidden antialiased">
      
      {/* 1. TOP ANNOUNCEMENT RIBBON */}
      <div className="bg-gradient-to-r from-orange-500 to-rose-500 text-white py-2.5 px-4 text-center text-xs font-semibold tracking-wider relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Star className="w-4 h-4 fill-current text-amber-200" />
          <span>DEOGHAR’S EXCLUSIVE 5.0★ EVENT PLANNERS</span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline font-normal">Now booking ceremonies for Late 2026 and Winter 2027 seasons</span>
        </div>
      </div>

      {/* 2. NAVIGATION BAR */}
      <header className={`fixed top-10 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'top-0' : 'top-10'
      }`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className={`rounded-full border backdrop-blur-md transition-all duration-300 ${
            scrolled 
              ? 'bg-white/95 border-zinc-200/60 p-3 sm:py-3.5 sm:px-6 shadow-xl' 
              : 'bg-white/80 border-white/40 p-4 sm:py-5 sm:px-8 shadow-sm'
          }`}>
            <div className="flex items-center justify-between">
              
              {/* Brand Logo Identity */}
              <a href="#" className="flex items-center gap-2.5 group">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-500 to-rose-500 flex items-center justify-center text-white shadow-md shadow-rose-500/10 transition-transform duration-300 group-hover:rotate-12">
                  <Sparkles className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <span className="font-serif text-lg sm:text-xl font-extrabold tracking-tight text-zinc-900 block leading-tight">
                    {BRAND_NAME}
                  </span>
                  <span className="text-[10px] font-bold text-zinc-400 tracking-widest block uppercase -mt-0.5">
                    Deoghar VIP Services
                  </span>
                </div>
              </a>

              {/* Desktop Menu Anchors */}
              <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-zinc-600">
                <a href="#why-magical-touch" className="hover:text-amber-600 transition-colors">The Promise</a>
                <a href="#portfolio" className="hover:text-amber-600 transition-colors">Curated Portfolio</a>
                <a href="#budget-estimator" className="hover:text-amber-600 transition-colors">Cost Estimator</a>
                <a href="#testimonials" className="hover:text-amber-600 transition-colors">Reviews</a>
                <a href="#contact-section" className="hover:text-amber-600 transition-colors">Contact HQ</a>
              </nav>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={triggerGeneralConsultation}
                  className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold transition-all duration-200 shadow-md shadow-zinc-950/10 border border-zinc-900"
                  id="nav-btn-consult"
                >
                  Book 5.0★ Consultation
                </button>

                {/* Mobile Menu Toggle Button */}
                <button 
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 rounded-full md:hidden text-zinc-700 hover:bg-zinc-100 transition-colors"
                  id="nav-btn-mobile-toggle"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* Mobile Slide-down Nav Tray */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute left-4 right-4 mt-2 bg-white/95 rounded-2xl border border-zinc-200/80 p-5 shadow-2xl backdrop-blur-lg flex flex-col gap-4 text-sm font-semibold text-zinc-800 md:hidden"
            >
              <a 
                href="#why-magical-touch" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 border-b border-zinc-100 text-zinc-700 hover:text-orange-600"
              >
                The Promise
              </a>
              <a 
                href="#portfolio" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 border-b border-zinc-100 text-zinc-700 hover:text-orange-600"
              >
                Curated Portfolio
              </a>
              <a 
                href="#budget-estimator" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 border-b border-zinc-100 text-zinc-700 hover:text-orange-600"
              >
                Cost Estimator
              </a>
              <a 
                href="#testimonials" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 border-b border-zinc-100 text-zinc-700 hover:text-orange-600"
              >
                Reviews & Ratings
              </a>
              <a 
                href="#contact-section" 
                onClick={() => setMobileMenuOpen(false)} 
                className="py-2 text-zinc-700 hover:text-orange-600"
              >
                HQ (Karnibag B)
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  triggerGeneralConsultation();
                }}
                className="w-full mt-2 py-3 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-xl text-center font-bold text-xs shadow-md shadow-rose-500/10"
                id="nav-btn-mobile-consult"
              >
                Secure 5.0★ Consultation Slot
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 3. HERO SECTION */}
      <section className="relative pt-44 pb-20 sm:pt-52 sm:pb-32 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-50/70 via-white to-white overflow-hidden">
        
        {/* Floating geometric luxury backdrops */}
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-gradient-to-tr from-amber-100 to-rose-100/30 rounded-full blur-3xl opacity-60 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Hero Brand Content - 7 cols */}
            <div className="lg:col-span-7 space-y-8 select-none text-left">
              
              {/* Rating Star Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-orange-100 shadow-sm">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-zinc-900 tracking-tight">
                  Perfect 5.0 Google Rating
                </span>
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" />
              </div>

              {/* Master Tagline Titles */}
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl font-serif font-extrabold text-zinc-900 tracking-tight leading-[1.08] block">
                  A Magical Touch: <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-rose-500">
                    Crafting Perfection
                  </span> <br />
                  In Every Event.
                </h1>
                
                <p className="text-base sm:text-lg text-zinc-500 font-sans max-w-xl leading-relaxed font-light">
                  Deoghar’s elite wedding directors & corporate coordinators. We don't just stage high-concept parties—we deliver seamless, stress-free perfection under an absolute 5.0 Google reputation.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={triggerGeneralConsultation}
                  className="px-8 py-4.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-bold text-sm tracking-wide shadow-xl shadow-rose-500/20 hover:shadow-rose-500/30 transition-all duration-300 flex items-center justify-center gap-2 group"
                  id="hero-btn-consult"
                >
                  Book a Consultation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href="#portfolio"
                  className="px-8 py-4.5 rounded-full bg-zinc-50 hover:bg-zinc-100 text-zinc-800 text-sm font-semibold tracking-wide border border-zinc-200/60 transition-all duration-200 flex items-center justify-center gap-1.5"
                >
                  Inspect Our Curated Magic
                </a>
              </div>

              {/* Trust assurances block */}
              <div className="pt-8 grid grid-cols-3 gap-6 border-t border-zinc-100 max-w-lg">
                <div>
                  <span className="block font-serif text-2xl font-black text-zinc-900">5.0 ★</span>
                  <span className="block text-[10px] uppercase font-bold text-zinc-400 tracking-widest mt-1">Google Verified</span>
                </div>
                <div>
                  <span className="block font-serif text-2xl font-black text-zinc-900">140+</span>
                  <span className="block text-[10px] uppercase font-bold text-zinc-400 tracking-widest mt-1">Perfect Ceremonies</span>
                </div>
                <div>
                  <span className="block font-serif text-2xl font-black text-zinc-900">100%</span>
                  <span className="block text-[10px] uppercase font-bold text-zinc-400 tracking-widest mt-1">Stress-Free Guarantee</span>
                </div>
              </div>

            </div>

            {/* Hero Image Showcase - 5 cols */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto w-full max-w-md aspect-square rounded-[36px] overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/src/assets/images/wedding_banner_1781349947138.jpg"
                  alt="Elegant Wedding Stage Setup A Magical Touch Organizer"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-102 hover:scale-105 transition-transform duration-700"
                />
                
                {/* Visual Label Tag Overlay */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-orange-100 flex items-center gap-1.5 text-[10px] font-bold text-zinc-800 shadow-sm animate-bounce">
                  <Sparkles className="w-3.5 h-3.5 text-orange-600 fill-current" />
                  <span>Real Wedding Stage in Devipur Palace</span>
                </div>
              </div>

              {/* Behind Deoghar Public school location tag overlay */}
              <div className="absolute -bottom-6 -left-4 bg-zinc-900 text-white rounded-2xl p-4 shadow-xl border border-zinc-800 max-w-[240px] hidden sm:block">
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-lg bg-orange-500 text-white mt-0.5 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-zinc-100">Physical Consultation HQ</span>
                    <span className="block text-[10px] text-zinc-400 mt-1">Karnibag B, Behind Deoghar Public School, Deoghar</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. THE PROMISE & TRUST STRATEGY */}
      <TrustSection />

      {/* 5. CURATED PORTFOLIO (THE MAGIC) */}
      <Portfolio onOpenConsultationWithParams={openConsultationWithParams} />

      {/* 6. INTERACTIVE COST CALCULATOR */}
      <BudgetEstimator onOpenConsultationWithParams={openConsultationWithParams} />

      {/* 7. VERIFIED CLIENT TESTIMONIALS */}
      <ReviewSection />

      {/* 8. DIRECT ENQUIRY CLOSING UNIT */}
      <section className="py-24 bg-gradient-to-br from-amber-50 to-rose-50 border-t border-b border-orange-100/50 relative overflow-hidden">
        {/* Soft floating stars */}
        <div className="absolute top-1/4 left-1/10 text-orange-200 pointer-events-none">
          <Sparkle className="w-12 h-12 fill-current" />
        </div>
        <div className="absolute bottom-1/4 right-1/10 text-rose-200 pointer-events-none">
          <Sparkle className="w-16 h-16 fill-current" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white rounded-full border border-orange-200 text-rose-600 text-[11px] font-bold tracking-wider uppercase">
            Let's Shape Your Landmark
          </span>

          <h2 className="text-4xl sm:text-5xl font-serif font-black text-zinc-900 tracking-tight">
            Ready to Discuss Your Dream Event?
          </h2>
          
          <p className="text-sm sm:text-base text-zinc-500 max-w-xl mx-auto leading-relaxed">
            Don't leave your generation's most beautiful memories to chance or low-end amateur planners. Let 'A Magical Touch' craft stress-free perfection in Deoghar.
          </p>

          <div className="pt-2">
            <button
              onClick={triggerGeneralConsultation}
              className="px-10 py-5 bg-zinc-900 hover:bg-zinc-800 text-white font-extrabold text-xs tracking-wider uppercase rounded-full shadow-xl shadow-zinc-950/20 hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center gap-2"
              id="closing-btn-enquiry"
            >
              Discuss Your Dream Event with Our Experts
              <ArrowUpRight className="w-4 h-4 ml-0.5" />
            </button>
          </div>

          <div className="pt-4 flex justify-center gap-6 text-xs text-zinc-400">
            <span>✓ No-obligation blueprint</span>
            <span>✓ Detailed venue layouts</span>
            <span>✓ Zero hidden surcharges</span>
          </div>
        </div>
      </section>

      {/* 9. CONTACT HQ & ROUTE INFORMATION */}
      <section id="contact-section" className="py-24 bg-white relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Contact Details (Left Column - 5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold text-rose-500 uppercase tracking-widest block mb-1">
                  We Are Always Locally Available
                </span>
                <h3 className="text-3xl font-serif font-bold text-zinc-900 tracking-tight">
                  Reach Our Creative Director
                </h3>
                <p className="mt-3 text-sm text-zinc-500 leading-relaxed font-sans font-light">
                  We consult directly from our design workshop in Karnibag B. Text on WhatsApp or book a phone consultation below to secure our execution calendar.
                </p>
              </div>

              {/* Location parameters */}
              <div className="space-y-6">
                
                {/* Physical HQ location card */}
                <div className="flex gap-4 p-5 rounded-2xl bg-zinc-50 border border-zinc-100 hover:border-orange-100 transition-colors">
                  <div className="p-3 bg-white text-orange-600 rounded-xl shadow-sm shrink-0">
                    <MapPin className="w-5 h-5 animate-bounce" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase font-bold text-zinc-400 tracking-wider">Operational HQ Address</span>
                    <span className="block text-sm font-semibold text-zinc-900 mt-1 leading-normal">
                      {ADDRESS}
                    </span>
                  </div>
                </div>

                {/* Call Phone parameter */}
                <a 
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex gap-4 p-5 rounded-2xl bg-zinc-50 border border-zinc-100 hover:border-orange-100 transition-colors hover:text-orange-950 block text-left"
                >
                  <div className="p-3 bg-white text-amber-600 rounded-xl shadow-sm shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase font-bold text-zinc-400 tracking-wider">Hotline Curation Line</span>
                    <span className="block text-sm font-semibold text-zinc-900 mt-1 hover:underline">
                      {PHONE_NUMBER}
                    </span>
                  </div>
                </a>

                {/* Direct email parameters */}
                <a 
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex gap-4 p-5 rounded-2xl bg-zinc-50 border border-zinc-100 hover:border-orange-100 transition-colors hover:text-orange-950 block text-left"
                >
                  <div className="p-3 bg-white text-rose-500 rounded-xl shadow-sm shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase font-bold text-zinc-400 tracking-wider">Email Inquiry Pitch</span>
                    <span className="block text-sm font-semibold text-zinc-900 mt-1 hover:underline truncate max-w-[240px]">
                      {CONTACT_EMAIL}
                    </span>
                  </div>
                </a>

              </div>
            </div>

            {/* Interactive Visual Map & Digital Gateway (Right Column - 7 cols) */}
            <div className="lg:col-span-7 bg-zinc-50/50 rounded-3xl p-6 sm:p-10 border border-zinc-100 space-y-8 text-left">
              <div>
                <h4 className="text-xl font-serif font-bold text-zinc-900">
                  Instant Digital Connection Gateways
                </h4>
                <p className="text-xs text-zinc-500 mt-1">
                  Prefer direct instant messaging over forms? Choose a communication channel below for immediate answers.
                </p>
              </div>

              {/* Action grid card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* WhatsApp Link Card */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20A%20Magical%20Touch%20Event%20Organiser.%20I%20am%20planning%20an%20event%20in%20Deoghar%20and%20would%20love%20to%20consult%20with%20your%20designers.`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-6 bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-100 hover:border-emerald-200 rounded-2xl text-left transition-all duration-200 block group"
                  id="direct-whatsapp-card"
                >
                  <span className="inline-flex p-2.5 rounded-lg bg-emerald-600 text-white font-black mb-4">
                    <Star className="w-4 h-4 fill-current" />
                  </span>
                  <h5 className="font-bold text-emerald-950 text-sm">Direct WhatsApp Sync</h5>
                  <p className="text-xs text-emerald-800 leading-relaxed mt-1.5">
                    Connect directly to the founder for immediate date availability inquiries.
                  </p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-emerald-700 uppercase mt-4 group-hover:translate-x-1 transition-transform">
                    Tap to Message <ArrowRight className="w-3 h-3" />
                  </span>
                </a>

                {/* Direct Phone Call Card */}
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="p-6 bg-orange-50 hover:bg-orange-100/60 border border-orange-100 hover:border-orange-200 rounded-2xl text-left transition-all duration-200 block group"
                  id="direct-call-card"
                >
                  <span className="inline-flex p-2.5 rounded-lg bg-orange-600 text-white font-black mb-4">
                    <Phone className="w-4 h-4" />
                  </span>
                  <h5 className="font-bold text-orange-950 text-sm">Priority Hotline</h5>
                  <p className="text-xs text-orange-850 leading-relaxed mt-1.5">
                    Talk directly to our event lead to brainstorm creative drapes and layout logic.
                  </p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-orange-700 uppercase mt-4 group-hover:translate-x-1 transition-transform">
                    Tap to Dial <ArrowRight className="w-3 h-3" />
                  </span>
                </a>
              </div>

              {/* Map/HQ Route Visualizer Component */}
              <div className="bg-white rounded-2xl p-5 border border-zinc-200/50 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                    <span className="text-xs font-bold text-zinc-700 uppercase tracking-wider">Hassle-Free Route Map Guide</span>
                  </div>
                  <span className="text-[10px] font-bold text-zinc-400">Deoghar Terminal Alignment</span>
                </div>
                
                {/* Visually simulated schematic route map */}
                <div className="bg-amber-50/20 border border-amber-200/40 rounded-xl p-4 space-y-3 font-sans text-xs">
                  <div className="flex justify-between items-center text-[10px] text-zinc-400 uppercase font-black tracking-widest border-b border-zinc-100 pb-1.5">
                    <span>From Landmark Node</span>
                    <span>To Karnibag B Creative Center</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-zinc-900">Deoghar Public School</span>
                    <span className="h-0.5 flex-1 border-t border-dashed border-zinc-300 mx-2" />
                    <span className="text-zinc-600 font-medium">Just Behind (2 mins walk)</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-zinc-900">Satsang Chowk Bypass</span>
                    <span className="h-0.5 flex-1 border-t border-dashed border-zinc-300 mx-2" />
                    <span className="text-zinc-600 font-medium">0.8 Kilometers (North-East)</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-zinc-900">Tower Chowk Market</span>
                    <span className="h-0.5 flex-1 border-t border-dashed border-zinc-300 mx-2" />
                    <span className="text-zinc-600 font-medium">1.5 Kilometers (Direct Rickshaw Route)</span>
                  </div>
                </div>

                <div className="pt-2 text-[10px] text-zinc-400 text-center">
                  Planning a site visit with your family? Text us on WhatsApp we will secure parking and VIP lounge refreshments.
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 10. ELITE EDITORIAL FOOTER */}
      <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-zinc-900 pb-12">
            {/* Visual logo block */}
            <div className="md:col-span-4 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4 fill-current" />
                </div>
                <span className="font-serif text-lg font-bold text-white tracking-tight">
                  {BRAND_NAME}
                </span>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed font-light font-sans">
                Elite wedding directors and theme planners. Perfect 5.0 Google Reputation in Jharkhand.
              </p>
            </div>

            {/* Quick anchors */}
            <div className="md:col-span-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold">
              <a href="#why-magical-touch" className="hover:text-white transition-colors">The 5.0 Promise</a>
              <a href="#portfolio" className="hover:text-white transition-colors">Our Portfolio</a>
              <a href="#budget-estimator" className="hover:text-white transition-colors">Dynamic Estimates</a>
              <a href="#testimonials" className="hover:text-white transition-colors">Client Reviews</a>
              <a href="#contact-section" className="hover:text-white transition-colors">Directions</a>
            </div>

            {/* Secure certification badge */}
            <div className="md:col-span-3 flex justify-end">
              <div className="px-4 py-2 bg-zinc-900/60 rounded-xl border border-zinc-800/80 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
                <span className="text-[10px] font-bold text-zinc-300">100% Secure Client Boarding</span>
              </div>
            </div>
          </div>

          {/* Copy notes & credits */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-zinc-600 font-sans font-light">
            <span>
              &copy; {new Date().getFullYear()} A Magical Touch. All Rights Reserved. Co-ordinated in Deoghar (Karnibag B).
            </span>
            <div className="flex items-center gap-4">
              <span>Aesthetic: Luxe Orange & Light Red</span>
              <span>•</span>
              <span>Design: Pure Plus Jakarta Sans</span>
            </div>
          </div>

        </div>
      </footer>

      {/* 11. CENTRAL REGISTRATION BOOKING MODAL */}
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialType={modalInitialType}
      />

    </div>
  );
}
