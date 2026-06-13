/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Sparkles, MapPin, Phone, Mail, Check, Star, AlertCircle } from 'lucide-react';
import { BRAND_NAME, PHONE_NUMBER, WHATSAPP_NUMBER } from '../data.ts';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: 'wedding' | 'party' | 'corporate' | 'other';
}

export default function BookingModal({ isOpen, onClose, initialType = 'wedding' }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState<'wedding' | 'party' | 'corporate' | 'other'>(initialType);
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState<number>(150);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [urgency, setUrgency] = useState<'normal' | 'high'>('normal');
  const [vibePreference, setVibePreference] = useState('elegant');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const nextStep = () => {
    if (step === 1 && !eventDate) {
      setError('Please select a preferred event date.');
      return;
    }
    setError('');
    setStep((prev) => prev + 1);
  };
  
  const prevStep = () => {
    setError('');
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) {
      setError('Please provide your name and contact phone number.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    
    // Simulate premium verification and submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setStep(1);
    setEventDate('');
    setGuestCount(150);
    setFullName('');
    setPhone('');
    setEmail('');
    setUrgency('normal');
    setVibePreference('elegant');
    setSubmitted(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-orange-100"
      >
        {/* Top Highlight strip in coral / light peach */}
        <div className="h-2 bg-gradient-to-r from-amber-400 to-rose-500" />

        {/* Modal Close */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full text-zinc-400 hover:text-zinc-800 hover:bg-zinc-100 transition-colors duration-200"
          id="close-booking-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 sm:p-10">
          {!submitted ? (
            <div>
              {/* Header */}
              <div className="mb-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-600 border border-rose-100/50">
                  <Star className="w-3.5 h-3.5 fill-current text-rose-500" />
                  Elite 5.0 Star Planning
                </span>
                <h3 className="mt-3 text-3xl font-serif font-semibold text-zinc-900 tracking-tight">
                  Design Your Dream Event
                </h3>
                <p className="mt-1.5 text-sm text-zinc-500">
                  Provide your initial details and our principal designer will build your custom roadmap.
                </p>
              </div>

              {/* Progress Bar */}
              <div className="relative mb-8 bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-400 to-rose-500 transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>

              {error && (
                <div className="mb-6 p-4 rounded-xl bg-orange-50 border border-orange-200 text-orange-800 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Steps */}
              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-sm font-semibold text-zinc-700 mb-3">
                        What type of ceremony or gathering are you planning?
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: 'wedding', label: 'Wedding & Engagement', desc: 'Bespoke royal matrimonies' },
                          { id: 'party', label: 'Theme Party', desc: 'Creative bespoke celebrations' },
                          { id: 'corporate', label: 'Corporate Excellence', desc: 'Sleek executive gatherings' },
                          { id: 'other', label: 'Custom Landmark', desc: 'Tailored private milestones' }
                        ].map((type) => (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setEventType(type.id as any)}
                            className={`p-4 rounded-2xl border text-left transition-all duration-200 ${
                              eventType === type.id 
                                ? 'border-orange-500 bg-orange-50/50 shadow-sm ring-1 ring-orange-500' 
                                : 'border-zinc-200 hover:border-zinc-300 bg-white'
                            }`}
                            id={`evt-type-${type.id}`}
                          >
                            <span className="block font-semibold text-zinc-900 text-sm">{type.label}</span>
                            <span className="block text-xs text-zinc-500 mt-1">{type.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-zinc-700 mb-2">
                          Preferred Date
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm text-zinc-800"
                            id="brief-event-date"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-zinc-700 mb-1">
                          Est. Guest Count ({guestCount})
                        </label>
                        <div className="pt-2">
                          <input
                            type="range"
                            min="20"
                            max="1500"
                            step="10"
                            value={guestCount}
                            onChange={(e) => setGuestCount(parseInt(e.target.value))}
                            className="w-full accent-orange-500"
                            id="brief-guest-slider"
                          />
                          <div className="flex justify-between text-xs text-zinc-400 mt-1">
                            <span>20 guests</span>
                            <span className="text-zinc-600 font-medium">Approx. {guestCount}</span>
                            <span>1500+ guests</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={nextStep}
                        className="px-6 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-sm transition-colors duration-200 flex items-center gap-1"
                        id="btn-step1-next"
                      >
                        Style & Vibe
                        <Sparkles className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-sm font-semibold text-zinc-700 mb-3">
                        Select preferred event mood/theme
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          { id: 'romantic', title: 'Grand & Romantic', desc: 'Shimmering lights, timeless red & peach florals' },
                          { id: 'minimalist', title: 'Modern Clean', desc: 'Vast negative spaces, bold typography accents' },
                          { id: 'regal', title: 'Regal Heritage', desc: 'Bespoke luxury drapes, antique gold look' }
                        ].map((vibe) => (
                          <button
                            key={vibe.id}
                            type="button"
                            onClick={() => setVibePreference(vibe.id)}
                            className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                              vibePreference === vibe.id 
                                ? 'border-orange-500 bg-orange-50/50 ring-1 ring-orange-500' 
                                : 'border-zinc-200 hover:border-zinc-300 bg-white'
                            }`}
                            id={`vibe-pref-${vibe.id}`}
                          >
                            <span className="block font-semibold text-zinc-900 text-xs">{vibe.title}</span>
                            <span className="block text-[11px] text-zinc-500 mt-1 leading-relaxed">{vibe.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-zinc-700 mb-3">
                        Priority Level
                      </label>
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setUrgency('normal')}
                          className={`flex-1 py-3 px-4 rounded-xl border text-center transition-all ${
                            urgency === 'normal' 
                              ? 'border-orange-500 bg-orange-50/30 text-orange-950 font-medium' 
                              : 'border-zinc-200 hover:bg-zinc-50 text-zinc-600'
                          }`}
                          id="urgency-normal"
                        >
                          Standard Consultation
                        </button>
                        <button
                          type="button"
                          onClick={() => setUrgency('high')}
                          className={`flex-1 py-3 px-4 rounded-xl border text-center transition-all ${
                            urgency === 'high' 
                              ? 'border-rose-500 bg-rose-50/30 text-rose-950 font-medium' 
                              : 'border-zinc-200 hover:bg-zinc-50 text-zinc-600'
                          }`}
                          id="urgency-high"
                        >
                          Urgent Setup (Next 30 Days)
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="px-5 py-2.5 rounded-full border border-zinc-200 hover:bg-zinc-50 text-zinc-700 font-medium text-sm transition-colors duration-200"
                        id="btn-step2-back"
                      >
                        Back
                      </button>
                      
                      <button
                        type="button"
                        onClick={nextStep}
                        className="px-6 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-sm transition-colors duration-200"
                        id="btn-step2-next"
                      >
                        Contact Details
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-sm font-semibold text-zinc-700 mb-2">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Vikram Sharma"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm text-zinc-800"
                        id="brief-fullname"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-zinc-700 mb-2">
                          Phone Number (Preferably WhatsApp)
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g., +91 91555 XXXXX"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm text-zinc-800"
                          id="brief-phone"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-zinc-700 mb-2">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="e.g., contact@dream.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm text-zinc-800"
                          id="brief-email"
                        />
                      </div>
                    </div>

                    <div className="p-4 bg-orange-50/50 rounded-2xl border border-orange-100 flex items-start gap-3">
                      <div className="p-1 rounded bg-orange-100 text-amber-600 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="text-xs text-zinc-600 leading-relaxed">
                        <strong className="text-zinc-800 block">Deoghar Local Operations Base</strong>
                        Our core creative design center is located in Karnibag B (Behind Deoghar Public School). Your initial event layout proposal will be designed locally with precise regional vendor mapping.
                      </div>
                    </div>

                    <div className="pt-4 flex justify-between items-center">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="px-5 py-2.5 rounded-full border border-zinc-200 hover:bg-zinc-50 text-zinc-700 font-medium text-sm transition-colors duration-200"
                        id="btn-step3-back"
                      >
                        Back
                      </button>
                      
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-8 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-semibold text-sm shadow-md shadow-rose-500/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        id="btn-submit-consultation"
                      >
                        {isSubmitting ? 'Registering Your Perfect File...' : 'Secure My 5.0★ Consultation Slot'}
                        <Sparkles className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 mb-6 border border-emerald-100">
                <Check className="w-10 h-10 stroke-[2.5]" />
              </div>

              {/* Verified Badge */}
              <div className="max-w-md mx-auto">
                <span className="px-3 py-1 bg-amber-50 rounded-full border border-amber-200 text-[11px] font-bold tracking-wider text-amber-700 uppercase">
                  VIP Consultation Reserved
                </span>
                <h4 className="mt-4 text-3xl font-serif font-semibold text-zinc-900 tracking-tight">
                  Your Perfect Proposal is Sparked
                </h4>
                <p className="mt-3 text-sm text-zinc-500 leading-relaxed">
                  Thank you, <span className="font-semibold text-zinc-800">{fullName}</span>. We have created file <span className="font-mono text-xs bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-600">#AMT-2026-{Math.floor(Math.random() * 9000 + 1000)}</span> for your upcoming <span className="font-semibold text-zinc-800 capitalize">{eventType}</span> on <span className="font-semibold text-zinc-800">{eventDate}</span>.
                </p>
              </div>

              {/* Receipt Visual */}
              <div className="mt-8 mx-auto max-w-sm p-6 bg-amber-50/40 rounded-2xl border border-amber-100/60 text-left space-y-4">
                <div className="flex justify-between border-b border-amber-200/40 pb-2 text-xs text-zinc-500">
                  <span>REGISTRATION TYPE</span>
                  <span className="font-semibold text-zinc-700 uppercase">{eventType}</span>
                </div>
                <div className="flex justify-between border-b border-amber-200/40 pb-2 text-xs text-zinc-500">
                  <span>ESTIMATED SCALE</span>
                  <span className="font-semibold text-zinc-700">{guestCount} Guests</span>
                </div>
                <div className="flex justify-between border-b border-amber-200/40 pb-2 text-xs text-zinc-500">
                  <span>VIBE SPECIFICATION</span>
                  <span className="font-semibold text-zinc-700 capitalize">{vibePreference} Vibe</span>
                </div>
                <div className="flex justify-between text-xs text-zinc-500 pt-1">
                  <span>DIRECTOR ASSIGNED</span>
                  <span className="font-semibold text-rose-600">Principal Director (Local Devipur)</span>
                </div>
              </div>

              <p className="mt-8 text-xs text-zinc-400">
                A Magical Touch holds a perfect 5.0 Google rating. Our Senior Coordinator will text or call you at <span className="font-medium text-zinc-600">{phone}</span> within 2 hours.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20A%20Magical%20Touch%20Event%20Organiser%20-%20I%20just%20submitted%20consultation%20file%20for%20my%20${eventType}.%20Can%20we%20discuss%20urgently?`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs tracking-wide uppercase transition-colors duration-200 inline-flex items-center justify-center gap-1.5"
                  id="modal-success-whatsapp"
                >
                  Message Founder on WhatsApp
                </a>
                <button
                  onClick={() => {
                    handleReset();
                    onClose();
                  }}
                  className="px-6 py-3 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold text-xs tracking-wide uppercase transition-all duration-200"
                  id="modal-success-close"
                >
                  Return to Home
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
