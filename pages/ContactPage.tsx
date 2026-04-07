import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Mail, MapPin } from 'lucide-react';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_FORM_ID
  ? `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_FORM_ID}`
  : null;

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    if (FORMSPREE_ENDPOINT) {
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });
        if (res.ok) {
          setSubmitted(true);
          form.reset();
        } else {
          const data = await res.json();
          setError(data.error || 'Something went wrong. Please try again.');
        }
      } catch {
        setError('Network error. Please try again later.');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      await new Promise((r) => setTimeout(r, 500));
      setSubmitted(true);
      form.reset();
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-brand-navy py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Start the Conversation</h1>
          <p className="text-xl text-slate-300">Let’s talk if you’re serious about building something that lasts.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <div>
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6 bg-slate-50 p-8 rounded-xl border border-slate-200">
                  {error && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-sm text-red-700 text-sm">
                      {error}
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                      <input type="text" id="name" name="name" required className="w-full px-4 py-2 border border-slate-300 rounded-sm focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input type="email" id="email" name="email" required className="w-full px-4 py-2 border border-slate-300 rounded-sm focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Interest</label>
                    <select id="subject" name="interest" className="w-full px-4 py-2 border border-slate-300 rounded-sm focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none bg-white">
                      <option value="Startup Studio">Startup Studio</option>
                      <option value="AI Strategy & Systems">AI Strategy & Systems</option>
                      <option value="Advisory Services">Advisory Services</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea id="message" name="message" rows={4} required className="w-full px-4 py-2 border border-slate-300 rounded-sm focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none"></textarea>
                  </div>
                  <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              ) : (
                <div className="bg-green-50 border border-green-200 p-8 rounded-xl text-center">
                  <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent</h3>
                  <p className="text-green-700">Thank you for contacting Alrhazes. Our team will review your inquiry and get back to you shortly.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-4 text-sm font-medium text-green-800 underline">Send another message</button>
                </div>
              )}
            </div>

            {/* Offices */}
            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-serif font-bold text-brand-navy mb-6">Our Offices</h3>
                <div className="space-y-8">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold">
                        <MapPin size={24} />
                      </div>
                    </div>
                    <div className="ml-6">
                      <h4 className="text-lg font-bold text-brand-navy">Riyadh, Saudi Arabia</h4>
                      <p className="text-slate-600 mt-1">Olaya District, Vision Tower</p>
                      <p className="text-slate-500 text-sm mt-1">Serving the GCC Region</p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-brand-teal/10 rounded-full flex items-center justify-center text-brand-teal">
                        <MapPin size={24} />
                      </div>
                    </div>
                    <div className="ml-6">
                      <h4 className="text-lg font-bold text-brand-navy">Dhaka, Bangladesh</h4>
                      <p className="text-slate-600 mt-1">Gulshan 2, Tech Park</p>
                      <p className="text-slate-500 text-sm mt-1">Engineering & Execution Hub</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brand-navy p-8 rounded-xl text-white">
                <Mail size={32} className="text-brand-gold mb-4" />
                <h4 className="text-xl font-bold mb-2">Direct Inquiries</h4>
                <p className="text-slate-300 mb-4">For urgent strategy bookings or partnership proposals.</p>
                <a href="mailto:hello@alrhazes.com" className="text-lg font-medium hover:text-brand-gold transition-colors">hello@alrhazes.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};