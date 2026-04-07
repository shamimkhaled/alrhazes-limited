import React from 'react';
import { PageView } from '../types';

interface WorkPageProps {
  onNavigate: (view: PageView) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-brand-light">
      <section className="bg-brand-navy py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif font-bold mb-4">Case Focus</h1>
          <p className="text-slate-300 text-lg max-w-2xl">Real outcomes. No fluff.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Case 1 */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-4">
              <div className="p-8 bg-brand-charcoal text-white md:col-span-1 flex flex-col justify-center">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-teal mb-2">Fintech</span>
                <h3 className="text-2xl font-serif font-bold">Digital Wallet MVP</h3>
              </div>
              <div className="p-8 md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h4 className="font-bold text-brand-navy mb-2">Problem</h4>
                  <p className="text-sm text-slate-600">Client needed a regulation-compliant wallet architecture for South Asia within 4 months.</p>
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy mb-2">Approach</h4>
                  <p className="text-sm text-slate-600">Designed modular microservices architecture. Partnered with Bangladesh engineering team for rapid deployment.</p>
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy mb-2">Outcome</h4>
                  <p className="text-sm text-slate-600">Launched MVP in 14 weeks. Secured seed funding based on functional product.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Case 2 */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
             <div className="grid grid-cols-1 md:grid-cols-4">
              <div className="p-8 bg-brand-charcoal text-white md:col-span-1 flex flex-col justify-center">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-2">GovTech</span>
                <h3 className="text-2xl font-serif font-bold">Smart City Data</h3>
              </div>
              <div className="p-8 md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h4 className="font-bold text-brand-navy mb-2">Problem</h4>
                  <p className="text-sm text-slate-600">Municipal body drowning in unstructured data from disparate sensors.</p>
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy mb-2">Approach</h4>
                  <p className="text-sm text-slate-600">Implemented AI data pipeline to ingest, clean, and visualize traffic and utility usage.</p>
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy mb-2">Outcome</h4>
                  <p className="text-sm text-slate-600">Reduced operational response time by 30%. Dashboard adopted by city leadership.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Insights Section embedded as requested in structure */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-brand-navy mb-2">Insights</h2>
              <p className="text-slate-500">Short essays and market signals.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { title: "The Gulf-South Asia Tech Corridor", tag: "Market Signals", date: "Oct 2023" },
               { title: "5 Startup Mistakes to Avoid in Riyadh", tag: "Advisory", date: "Sep 2023" },
               { title: "Why Governance Matters in AI Scaling", tag: "AI Strategy", date: "Aug 2023" }
             ].map((post, i) => (
               <div key={i} className="group cursor-pointer">
                 <div className="text-xs font-bold text-brand-gold uppercase tracking-wide mb-2">{post.tag}</div>
                 <h3 className="text-xl font-bold text-brand-navy group-hover:text-brand-gold transition-colors mb-2">{post.title}</h3>
                 <p className="text-slate-400 text-sm mb-4">{post.date}</p>
                 <span className="text-sm font-medium underline decoration-slate-300 underline-offset-4 group-hover:decoration-brand-gold">Read Essay</span>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};