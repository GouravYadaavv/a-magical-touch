/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Check, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface BudgetEstimatorProps {
  onOpenConsultationWithParams: (params: {
    type: 'wedding' | 'party' | 'corporate' | 'other';
    guestCount: number;
    vibe: string;
  }) => void;
}

export default function BudgetEstimator({ onOpenConsultationWithParams }: BudgetEstimatorProps) {
  const [eventType, setEventType] = useState<'wedding' | 'party' | 'corporate'>('wedding');
  const [guestCount, setGuestCount] = useState<number>(300);
  const [decorTier, setDecorTier] = useState<'exquisite' | 'royal' | 'magical-signature'>('royal');
  const [cateringTier, setCateringTier] = useState<'gourmet' | 'imperial' | 'none'>('gourmet');
  const [productionTier, setProductionTier] = useState<'standard' | 'cinematic' | 'spectacle'>('standard');

  const calculateEstimate = () => {
    // Base Rates per Guest
    let basePerGuest = 600; // default catering & basic service
    if (cateringTier === 'imperial') basePerGuest = 1200;
    if (cateringTier === 'none') basePerGuest = 150; // logistics coordination only

    // Fixed Decor Package Prices (adapted for elegant regional Deoghar parameters)
    let decorPrice = 85000;
    if (decorTier === 'royal') decorPrice = 210000;
    if (decorTier === 'magical-signature') decorPrice = 450000;

    // Fixed Production & Sound Package Prices
    let productionPrice = 45000;
    if (productionTier === 'cinematic') productionPrice = 110000;
    if (productionTier === 'spectacle') productionPrice = 280000;

    // Event Multiplier
    let multiplier = 1.0;
    if (eventType === 'wedding') multiplier = 1.15; // requires deeper micro-management
    if (eventType === 'corporate') multiplier = 1.05; // technical overheads

    const subtotal = (guestCount * basePerGuest + decorPrice + productionPrice) * multiplier;
    
    // Return low/high range representing customizable flexibility
    const lowRange = Math.round(subtotal * 0.95);
    const highRange = Math.round(subtotal * 1.1);

    return { lowRange, highRange };
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const { lowRange, highRange } = calculateEstimate();

  const handleLaunchConsultation = () => {
    let vibeMap = 'romantic';
    if (decorTier === 'magical-signature') vibeMap = 'regal';
    if (eventType === 'corporate') vibeMap = 'minimalist';

    onOpenConsultationWithParams({
      type: eventType,
      guestCount,
      vibe: vibeMap
    });
  };

  return (
    <section id="budget-estimator" className="py-20 bg-white border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-xs font-semibold tracking-wider uppercase mb-4">
            <Calculator className="w-3.5 h-3.5" />
            Empirical Transparency
          </div>
          <h2 className="text-4xl font-serif font-semibold text-zinc-900 tracking-tight sm:text-5xl">
            Interactive Cost Transparency
          </h2>
          <p className="mt-4 text-base text-zinc-500 leading-relaxed font-sans">
            We don’t believe in hidden fees or back-alley markup. Design your estimated blueprint below and customize our signature planning services in real-time.
          </p>
        </div>

        {/* Dynamic Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls - Left side (7 cols) */}
          <div className="lg:col-span-7 bg-zinc-50/50 rounded-3xl p-6 sm:p-8 border border-zinc-100 space-y-8 flex flex-col justify-between">
            <div className="space-y-8">
              {/* Event Type Select */}
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
                  1. Choose Service Segment
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'wedding', label: 'Wedding' },
                    { id: 'party', label: 'Theme Party' },
                    { id: 'corporate', label: 'Corporate' }
                  ].map((srv) => (
                    <button
                      key={srv.id}
                      onClick={() => setEventType(srv.id as any)}
                      className={`py-3 px-1 rounded-xl text-xs font-semibold text-center border transition-all ${
                        eventType === srv.id
                          ? 'border-orange-500 bg-white text-orange-600 shadow-sm font-bold ring-1 ring-orange-500/30'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                      }`}
                      id={`calc-srv-${srv.id}`}
                    >
                      {srv.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest Count Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest">
                    2. Scope & Density (Guests)
                  </label>
                  <span className="text-sm font-bold text-zinc-800 bg-white px-2.5 py-1 rounded-lg border border-zinc-200/50">
                    {guestCount} Guests
                  </span>
                </div>
                <div className="pt-2">
                  <input
                    type="range"
                    min="50"
                    max="1200"
                    step="25"
                    value={guestCount}
                    onChange={(e) => setGuestCount(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                    id="calc-guest-range"
                  />
                  <div className="flex justify-between text-[11px] text-zinc-400 mt-1">
                    <span>50 guests (Intimate)</span>
                    <span>1200+ guests (Grand Core)</span>
                  </div>
                </div>
              </div>

              {/* Decor & Floral Tier */}
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
                  3. Aesthetic Canvas & Floral Architecture
                </label>
                <div className="space-y-2">
                  {[
                    { id: 'exquisite', title: 'Exquisite Modernist', desc: 'Minimal clean structures, selected peach & white roses, high negative space' },
                    { id: 'royal', title: 'Royal Heritage Cascade', desc: 'Full venue draping, grand stage structure with light red floral columns, grand entry, custom candles' },
                    { id: 'magical-signature', title: 'A Magical Touch Signature Canopy', desc: 'Zero limits. Complete custom set constructions, architectural lighting integration, bespoke glass domes' }
                  ].map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => setDecorTier(tier.id as any)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start justify-between gap-3 ${
                        decorTier === tier.id
                          ? 'border-orange-500 bg-white shadow-sm ring-1 ring-orange-500/30'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                      id={`calc-decor-${tier.id}`}
                    >
                      <div className="flex-1">
                        <span className="block font-semibold text-zinc-900 text-xs">{tier.title}</span>
                        <span className="block text-[11px] text-zinc-500 mt-1.5 leading-relaxed">{tier.desc}</span>
                      </div>
                      <div className={`mt-0.5 w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                        decorTier === tier.id ? 'border-orange-500 bg-orange-500 text-white' : 'border-zinc-300'
                      }`}>
                        {decorTier === tier.id && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Fine Food / Catering Tier */}
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
                  4. Fine Food & Culinary Curation
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'none', title: 'Coordination Only', desc: 'We coordinate your outside caterer' },
                    { id: 'gourmet', title: 'Gourmet Fusion', desc: 'Curated Indian & global modern plates' },
                    { id: 'imperial', title: 'Imperial Gastronomy', desc: 'Fine artisanal stations, live counters' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setCateringTier(cat.id as any)}
                      className={`p-4 rounded-xl border text-left hover:border-zinc-300 transition-all ${
                        cateringTier === cat.id
                          ? 'border-orange-500 bg-white shadow-sm ring-1 ring-orange-500/20'
                          : 'border-zinc-200 bg-white'
                      }`}
                      id={`calc-catering-${cat.id}`}
                    >
                      <span className="block font-semibold text-zinc-900 text-xs">{cat.title}</span>
                      <span className="block text-[10px] text-zinc-500 mt-1 leading-relaxed">{cat.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Production and Cinematorgaphy */}
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
                  5. Sound, Light & Cinema Production
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'standard', title: 'Acoustic Sound & Wash', desc: 'Premium PA array, flawless ambient wash lights' },
                    { id: 'cinematic', title: 'Sleek Cinematic Showcase', desc: 'Choreographed light design, drone arrays, 2 videographers' },
                    { id: 'spectacle', title: 'Bespoke Visual Arena', desc: 'Projections, custom concert-grade rigging, premium film edit' }
                  ].map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => setProductionTier(prod.id as any)}
                      className={`p-4 rounded-xl border text-left hover:border-zinc-300 transition-all ${
                        productionTier === prod.id
                          ? 'border-orange-500 bg-white shadow-sm ring-1 ring-orange-500/20'
                          : 'border-zinc-200 bg-white'
                      }`}
                      id={`calc-prod-${prod.id}`}
                    >
                      <span className="block font-semibold text-zinc-900 text-xs">{prod.title}</span>
                      <span className="block text-[10px] text-zinc-500 mt-1 leading-relaxed">{prod.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Visual - Right side (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-3xl bg-zinc-900 text-white border border-zinc-800 shadow-xl relative overflow-hidden">
            {/* Soft decorative background circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20 mb-6">
                <Sparkles className="w-3.5 h-3.5 fill-current text-rose-400" />
                A Magical Touch Pricing Estimate
              </span>

              <h3 className="text-2xl font-serif font-semibold text-zinc-100 mb-1">
                Estimated Investment Plan
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-8">
                Estimated luxury setup ranges for Deoghar, customized completely around your core layout parameters:
              </p>

              {/* Range block */}
              <div className="space-y-5 bg-zinc-800/40 p-6 rounded-2xl border border-zinc-800">
                <div>
                  <div className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Estimated Budget Bracket</div>
                  <div className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-rose-400 font-sans">
                    {formatCurrency(lowRange)} - {formatCurrency(highRange)}
                  </div>
                </div>

                <div className="h-px bg-zinc-800" />

                <ul className="text-xs space-y-3 text-zinc-300">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Includes senior director assignment & 100% logistics curation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Includes rigorous weather contingency mapping & fire safeguards.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Transparent breakdown with zero back-alley pricing markups feel.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800 relative z-10">
              <button
                onClick={handleLaunchConsultation}
                className="w-full py-4 rounded-full bg-gradient-to-r from-orange-400 to-rose-500 hover:from-orange-500 hover:to-rose-600 text-white font-semibold text-sm tracking-wide shadow-lg shadow-rose-950/20 transition-all duration-300 flex items-center justify-center gap-2 group"
                id="btn-calc-request"
              >
                Draft Concept Architecture
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-zinc-500" />
                <span>Zero obligations. Subject to real venue alignment slots.</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
