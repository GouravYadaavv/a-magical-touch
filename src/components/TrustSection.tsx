/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Flame, Heart, Sparkles, Check } from 'lucide-react';
import { PERFECTION_PROMISE, REASSURANCES } from '../data.ts';

export default function TrustSection() {
  return (
    <section id="why-magical-touch" className="py-24 bg-white relative overflow-hidden">
      {/* Absolute backgrounds for luxury texture */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-orange-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-rose-50/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* The Perfection Promise Card */}
        <div className="bg-gradient-to-br from-amber-50/40 to-rose-50/20 rounded-[40px] p-8 sm:p-14 border border-orange-100/75 shadow-sm mb-20 text-center max-w-4xl mx-auto">
          <div className="flex justify-center items-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400 drop-shadow-sm animate-pulse" />
            ))}
            <span className="ml-2 bg-gradient-to-r from-orange-600 to-rose-600 text-transparent bg-clip-text font-black text-lg font-sans">5.0 / 5.0</span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-serif font-semibold text-zinc-900 tracking-tight">
            {PERFECTION_PROMISE.headline}
          </h3>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-rose-500">
            {PERFECTION_PROMISE.subheadline}
          </p>

          <p className="mt-6 text-zinc-600 text-sm leading-relaxed sm:text-base max-w-2xl mx-auto font-sans font-light">
            {PERFECTION_PROMISE.body}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-zinc-500">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-500" />
              100% Verified Google Reviews
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-500" />
              Karnibag B Creative HQ, Deoghar
            </span>
          </div>
        </div>

        {/* Why We Are Deoghar's Top Choice Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Text block & process */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-rose-500 uppercase tracking-widest block mb-2">
                Why Elite Planners Choose Us
              </span>
              <h3 className="text-3xl font-serif font-bold text-zinc-900 tracking-tight">
                Our Signature Planning Process
              </h3>
              <p className="mt-4 text-sm text-zinc-500 leading-relaxed">
                Deoghar deserves better than chaotic, screaming coordinator crews. We approach production like fine-art builders—calm, confident, and structured.
              </p>
            </div>

            {/* Process Accordion/Timeline */}
            <div className="space-y-4">
              {[
                {
                  step: "01",
                  title: "Aesthetic Conclave & Mood Boarding",
                  desc: "We align on color tones (like luxury corals, soft orange highlights, raw brass, and linen whites), staging heights, and venue constraints locally at Karnibag B."
                },
                {
                  step: "02",
                  title: "Strict Contingency Blueprinting",
                  desc: "We formulate comprehensive blueprints—re-securing waterproof canopies, stabilizing generator backlogs, and ensuring guest navigation bottlenecks have personal hostess guides."
                },
                {
                  step: "03",
                  title: "The Immersive Unveiling",
                  desc: "Watch your vision manifest with majestic acoustic precision, zero chaotic noise, and beautifully timed event transitions."
                }
              ].map((proc, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 hover:border-orange-100 transition-colors">
                  <span className="text-xl font-serif font-semibold text-orange-500">{proc.step}</span>
                  <div>
                    <h5 className="font-semibold text-zinc-900 text-sm">{proc.title}</h5>
                    <p className="mt-1 text-xs text-zinc-500 leading-relaxed">{proc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Reassurances Cards */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">
              Our Professional Safeguards
            </h4>

            {REASSURANCES.map((reas, index) => (
              <div 
                key={index}
                className="bg-zinc-50 rounded-2xl p-6 border border-zinc-100 hover:border-orange-200 transition-colors"
              >
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 rounded-xl bg-orange-50 text-orange-600 mt-0.5 shrink-0">
                    {index === 0 && <Star className="w-5 h-5 fill-current" />}
                    {index === 1 && <Sparkles className="w-5 h-5" />}
                    {index === 2 && <ShieldCheck className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-900 text-base">
                      {reas.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-zinc-500 leading-relaxed">
                      {reas.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Quick trust snippet */}
            <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 text-[11px] text-zinc-600 flex items-center gap-2 mt-4">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Fully compliant liability coverage and certified technical structure guidelines in Jharkhand state.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
