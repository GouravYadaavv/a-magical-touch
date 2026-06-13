/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Users, CheckCircle2, ChevronRight, Star, Sparkles } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data.ts';
import { PortfolioItem } from '../types.ts';

interface PortfolioProps {
  onOpenConsultationWithParams: (params: {
    type: 'wedding' | 'party' | 'corporate' | 'other';
    guestCount: number;
    vibe: string;
  }) => void;
}

export default function Portfolio({ onOpenConsultationWithParams }: PortfolioProps) {
  const [filter, setFilter] = useState<'all' | 'wedding' | 'party' | 'corporate'>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredItems = filter === 'all' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-zinc-50 border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider text-rose-600 bg-rose-50 border border-rose-100 uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5 text-rose-500 fill-current" />
              The Magic Dissected
            </span>
            <h2 className="text-4xl font-serif font-semibold text-zinc-900 tracking-tight sm:text-5xl">
              Curated Portfolio
            </h2>
            <p className="mt-4 text-base text-zinc-500 leading-relaxed font-sans">
              No general templates or pre-fabricated drapes. Explore these genuine visual installations managed with 100% stress-free precision across the Deoghar region.
            </p>
          </div>

          {/* Premium Selector Pills */}
          <div className="flex flex-wrap gap-2 shrink-0">
            {[
              { id: 'all', label: 'All Curations' },
              { id: 'wedding', label: 'The Wedding Collection' },
              { id: 'party', label: 'Theme Parties' },
              { id: 'corporate', label: 'Corporate Excellence' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  filter === tab.id
                    ? 'bg-zinc-900 text-white shadow-md'
                    : 'bg-white text-zinc-600 hover:bg-zinc-100 border border-zinc-200/40'
                }`}
                id={`filter-tab-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="bg-white rounded-3xl overflow-hidden border border-zinc-100 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-full"
                id={`portfolio-card-${item.id}`}
              >
                <div>
                  {/* High impact Visual - Generated Image container */}
                  <div className="relative overflow-hidden aspect-[4/3] bg-zinc-100">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Category Overlay Pill */}
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-sm">
                      {item.category === 'wedding' ? 'Matrimonial Elite' : item.category === 'party' ? 'Creative Theme' : 'Corporate Apex'}
                    </span>

                    {/* Vibe & Scale Bottom Ribbon */}
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 flex justify-between items-center text-white">
                      <div className="flex items-center gap-1.5 text-xs">
                        <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                        <span className="truncate max-w-[150px]">{item.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <Users className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        <span>{item.scaleAndVibe}</span>
                      </div>
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-bold text-zinc-900 group-hover:text-orange-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-rose-500 uppercase tracking-widest mt-1">
                      {item.subtitle}
                    </p>
                    <p className="mt-3.5 text-xs text-zinc-500 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Tailored Specification lists */}
                    <div className="mt-6 pt-6 border-t border-zinc-100 space-y-2.5">
                      <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5">
                        Microscopic Deliverables
                      </h4>
                      {item.highlights.map((hlt, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-zinc-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{hlt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Instant CTA Bottom Area */}
                <div className="p-6 pt-0 mt-6">
                  <button
                    onClick={() => onOpenConsultationWithParams({
                      type: item.category,
                      guestCount: item.category === 'wedding' ? 600 : item.category === 'corporate' ? 250 : 150,
                      vibe: item.category === 'wedding' ? 'regal' : item.category === 'party' ? 'romantic' : 'minimalist'
                    })}
                    className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl text-xs font-bold bg-zinc-50 hover:bg-orange-50 text-zinc-800 hover:text-orange-950 border border-zinc-100 hover:border-orange-200 transition-all group/btn"
                    id={`portfolio-btn-enquire-${item.id}`}
                  >
                    <span>License This Aesthetic Style</span>
                    <ChevronRight className="w-4 h-4 text-zinc-400 group-hover/btn:translate-x-1 transition-transform group-hover/btn:text-orange-600" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
