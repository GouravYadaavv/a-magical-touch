/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquareCode, Quote, UserCheck, Calendar } from 'lucide-react';
import { TESTIMONIALS } from '../data.ts';

export default function ReviewSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-zinc-900 text-white relative overflow-hidden">
      {/* Visual lighting accents resembling dynamic evening party washes */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-800 rounded-full border border-zinc-700 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4 animate-pulse">
            <Star className="w-3.5 h-3.5 fill-current" />
            Verified Google Reviews - 5.0★ Overall
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-zinc-100 tracking-tight">
            Loved By Deoghar's Most Discerning Families
          </h2>
          <p className="mt-3 text-xs text-zinc-400 leading-relaxed max-w-xl mx-auto">
            These are raw, unfiltered testimonials from those who entrusted their family legacy milestones and major executive gathers to our crew.
          </p>
        </div>

        {/* Carousel / Display Box */}
        <div className="relative">
          {/* Quote mark decorator */}
          <div className="absolute -top-10 -left-6 sm:-left-12 text-zinc-800 pointer-events-none">
            <Quote className="w-24 h-24 stroke-[1] text-zinc-800/40" />
          </div>

          <div className="bg-zinc-800/40 rounded-[32px] p-8 sm:p-12 border border-zinc-800 backdrop-blur-sm relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* 5 Stars */}
                <div className="flex gap-1">
                  {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="text-base sm:text-lg text-zinc-200 leading-relaxed font-sans font-light italic">
                  "{TESTIMONIALS[activeIndex].reviewText}"
                </blockquote>

                {/* Divider */}
                <div className="h-px bg-zinc-800" />

                {/* Client Metadata */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-sm">
                        {TESTIMONIALS[activeIndex].clientName}
                      </span>
                      <span className="h-1 w-1 bg-zinc-600 rounded-full" />
                      <span className="text-[11px] text-zinc-400">
                        {TESTIMONIALS[activeIndex].location}
                      </span>
                    </div>
                    <div className="text-xs text-rose-400 font-medium mt-1">
                      {TESTIMONIALS[activeIndex].eventType}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-zinc-500 font-mono text-[10px]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{TESTIMONIALS[activeIndex].date}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots & Nav */}
          <div className="mt-8 flex justify-between items-center z-10 relative">
            {/* Dots */}
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === i ? 'w-6 bg-orange-400' : 'w-1.5 bg-zinc-700 hover:bg-zinc-600'
                  }`}
                  id={`review-dot-${i}`}
                />
              ))}
            </div>

            {/* Nav Arrows */}
            <div className="flex gap-2">
              <button
                onClick={prevReview}
                className="p-3 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                id="testimonial-nav-prev"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextReview}
                className="p-3 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                id="testimonial-nav-next"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
