import React from 'react';
import { Button } from '../components/Button';
import { PageView } from '../types';
import { CheckCircle2 } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (view: PageView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-navy py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Story</h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            Alrhazes Limited was formed to bridge the gap between ambitious ideas and operational reality. We sit between strategy and execution.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold text-brand-navy mb-6">Why Alrhazes?</h2>
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold font-bold">1</div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-bold text-brand-navy">We design before we build</h3>
                    <p className="text-slate-600">Architecture and feasibility aren't afterthoughts. We ensure viability before code is written.</p>
                  </div>
                </div>
                <div className="flex">
                   <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold font-bold">2</div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-bold text-brand-navy">We validate before we scale</h3>
                    <p className="text-slate-600">We use data-driven validation to prove product-market fit early, saving capital and time.</p>
                  </div>
                </div>
                <div className="flex">
                   <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold font-bold">3</div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-lg font-bold text-brand-navy">We stay involved</h3>
                    <p className="text-slate-600">Our partnership doesn't end at launch. We assist with operational scaling and regional expansion.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-100 p-8 rounded-2xl h-full flex items-center justify-center">
                {/* Visual placeholder */}
                <div className="text-center">
                    <p className="text-6xl font-serif text-brand-navy/10 font-bold mb-4">"Strategy without execution is hallucination."</p>
                    <p className="text-slate-500 italic">- Management Principle</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Saudi-Bangladesh Advantage */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-gold font-bold uppercase tracking-wider text-sm">The Strategic Bridge</span>
            <h2 className="text-3xl font-serif font-bold text-brand-navy mt-2">Saudi-Bangladesh Advantage</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Saudi Side */}
            <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-brand-gold">
              <h3 className="text-2xl font-bold text-brand-navy mb-4">Saudi Arabia</h3>
              <p className="text-slate-500 mb-6 font-medium">Vision, Capital, Scale</p>
              <ul className="space-y-3">
                {['Government entities & Innovation Programs', 'Vision 2030 Initiatives', 'Regulatory Governance', 'Regional Market Access'].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle2 size={18} className="text-brand-gold mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bangladesh Side */}
            <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-brand-teal">
              <h3 className="text-2xl font-bold text-brand-navy mb-4">Bangladesh</h3>
              <p className="text-slate-500 mb-6 font-medium">Execution, Engineering, Speed</p>
              <ul className="space-y-3">
                {['Deep Tech Talent Pool', 'Rapid Prototyping Capabilities', 'Cost-Effective Development', 'Agile Software Culture'].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle2 size={18} className="text-brand-teal mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center bg-brand-navy text-white p-8 rounded-xl">
            <h3 className="text-xl font-bold mb-2">What this means for clients</h3>
            <p className="text-slate-300 max-w-2xl mx-auto mb-6">Faster build cycles. Lower experimentation costs. Region-ready products that comply with Gulf standards but are built with South Asian speed.</p>
            <Button onClick={() => onNavigate('contact')} variant="primary">Discuss Your Project</Button>
          </div>
        </div>
      </section>
    </div>
  );
};