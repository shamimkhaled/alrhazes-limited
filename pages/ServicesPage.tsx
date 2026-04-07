import React, { useState } from 'react';
import { Button } from '../components/Button';
import { PageView } from '../types';
import { Brain, Layout, BarChart3, ChevronRight, Zap, Code, PieChart } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (view: PageView) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  type TabId = 'studio' | 'enterprise' | 'advisory';
  const [activeTab, setActiveTab] = useState<TabId>('studio');

  const tabs: { id: TabId; label: string }[] = [
    { id: 'studio', label: 'Startup Studio' },
    { id: 'enterprise', label: 'AI & Enterprise Solutions' },
    { id: 'advisory', label: 'Advisory & Programs' },
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-light py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-serif font-bold text-brand-navy mb-6">Our Capabilities</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Three clear lanes to help you design, build, and scale.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-20 bg-white/95 backdrop-blur z-30 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-brand-gold text-brand-navy'
                    : 'border-transparent text-slate-500 hover:text-brand-navy hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-20 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Startup Studio */}
          {activeTab === 'studio' && (
            <div className="animate-fadeIn">
              <div className="flex flex-col lg:flex-row gap-12 mb-16">
                <div className="lg:w-1/3">
                  <div className="bg-brand-navy text-white p-8 rounded-xl h-full">
                    <Layout size={48} className="text-brand-gold mb-6" />
                    <h2 className="text-3xl font-serif font-bold mb-4">Startup Studio</h2>
                    <p className="text-slate-300 mb-8">
                      For early-stage founders and corporate innovation teams. We turn concepts into real products.
                    </p>
                    <div className="space-y-2">
                        <div className="text-sm font-bold uppercase text-brand-gold tracking-wide">Perfect For</div>
                        <ul className="text-slate-300 space-y-1">
                            <li>• Early-stage founders</li>
                            <li>• Corporate Innovation teams</li>
                            <li>• Government-supported startups</li>
                        </ul>
                    </div>
                  </div>
                </div>
                <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-6 border border-slate-200 rounded-lg hover:border-brand-gold transition-colors">
                    <Zap className="text-brand-navy mb-4" />
                    <h3 className="text-xl font-bold mb-2">Idea Validation</h3>
                    <p className="text-slate-600 text-sm">Testing assumptions before writing code. MVP strategy and market fit analysis.</p>
                  </div>
                  <div className="p-6 border border-slate-200 rounded-lg hover:border-brand-gold transition-colors">
                    <Code className="text-brand-navy mb-4" />
                    <h3 className="text-xl font-bold mb-2">Product Architecture</h3>
                    <p className="text-slate-600 text-sm">Scalable tech stack selection and initial build. From 0 to 1.</p>
                  </div>
                  <div className="p-6 border border-slate-200 rounded-lg hover:border-brand-gold transition-colors">
                    <PieChart className="text-brand-navy mb-4" />
                    <h3 className="text-xl font-bold mb-2">Investor Readiness</h3>
                    <p className="text-slate-600 text-sm">Pitch decks, financial models, and narrative building. Not just slides, but substance.</p>
                  </div>
                  <div className="bg-brand-gold/10 p-6 rounded-lg flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-brand-gold mb-2">Outcome Focused</h3>
                    <p className="text-brand-charcoal text-sm">You leave with a real product, not just a document.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* AI Solutions */}
          {activeTab === 'enterprise' && (
            <div className="animate-fadeIn">
              <div className="flex flex-col lg:flex-row gap-12 mb-16">
                <div className="lg:w-1/3">
                  <div className="bg-slate-900 text-white p-8 rounded-xl h-full border border-slate-800">
                    <Brain size={48} className="text-brand-teal mb-6" />
                    <h2 className="text-3xl font-serif font-bold mb-4">AI & Enterprise</h2>
                    <p className="text-slate-300 mb-8">
                      Deploying responsible AI and scalable architecture for government and large enterprises.
                    </p>
                    <Button onClick={() => onNavigate('contact')} variant="outline" className="w-full border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-white">
                      Consult with us
                    </Button>
                  </div>
                </div>
                <div className="lg:w-2/3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                     <div className="bg-slate-50 p-6 rounded-lg">
                        <h3 className="font-bold text-brand-navy text-lg mb-2">AI Roadmap & Feasibility</h3>
                        <p className="text-slate-600 text-sm">Assessing data readiness and ROI before implementation.</p>
                     </div>
                     <div className="bg-slate-50 p-6 rounded-lg">
                        <h3 className="font-bold text-brand-navy text-lg mb-2">Decision Intelligence</h3>
                        <p className="text-slate-600 text-sm">Automating complex workflows with predictive modeling.</p>
                     </div>
                     <div className="bg-slate-50 p-6 rounded-lg">
                        <h3 className="font-bold text-brand-navy text-lg mb-2">Responsible AI</h3>
                        <p className="text-slate-600 text-sm">Bias detection, explainability, and governance frameworks.</p>
                     </div>
                     <div className="bg-slate-50 p-6 rounded-lg">
                        <h3 className="font-bold text-brand-navy text-lg mb-2">Security & Governance</h3>
                        <p className="text-slate-600 text-sm">Enterprise-grade security adhering to regional data sovereignty laws.</p>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Advisory */}
          {activeTab === 'advisory' && (
            <div className="animate-fadeIn">
              <div className="bg-slate-50 rounded-2xl p-12 text-center">
                <BarChart3 size={48} className="text-brand-navy mx-auto mb-6" />
                <h2 className="text-3xl font-serif font-bold text-brand-navy mb-6">Advisory & Programs</h2>
                <p className="text-slate-600 max-w-2xl mx-auto mb-10 text-lg">
                    We provide monthly and quarterly advisory for founders, run accelerator support programs, and guide public sector AI initiatives.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-4xl mx-auto">
                    <div className="bg-white p-6 rounded shadow-sm">
                        <h3 className="font-bold text-brand-gold mb-2">Founder Advisory</h3>
                        <p className="text-sm text-slate-600">Strategic mentorship for scaling and fundraising.</p>
                    </div>
                    <div className="bg-white p-6 rounded shadow-sm">
                        <h3 className="font-bold text-brand-gold mb-2">Corporate Innovation</h3>
                        <p className="text-sm text-slate-600">Designing internal incubation programs.</p>
                    </div>
                    <div className="bg-white p-6 rounded shadow-sm">
                        <h3 className="font-bold text-brand-gold mb-2">Public Sector</h3>
                        <p className="text-sm text-slate-600">Policy advice and implementation oversight.</p>
                    </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};