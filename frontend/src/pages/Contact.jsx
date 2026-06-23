import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500 py-8">
      <div className="text-center space-y-4 mb-10">
        <h1 className="text-4xl font-extrabold text-[var(--color-text-main)] tracking-tight">
          Get in Touch
        </h1>
        <p className="text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
          Whether you're a homeowner with questions or an enterprise looking for API integration, our team is here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="glass-card p-6 flex items-start gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg shrink-0">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="font-bold text-[var(--color-text-main)]">Email Support</h3>
              <p className="text-slate-500 text-sm mt-1 mb-2">Our team typically responds within 24 hours.</p>
              <a href="#" className="text-[var(--color-primary-600)] font-medium hover:underline">support@solarinsight.ai</a>
            </div>
          </div>
          
          <div className="glass-card p-6 flex items-start gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="font-bold text-[var(--color-text-main)]">Sales Inquiry</h3>
              <p className="text-slate-500 text-sm mt-1 mb-2">Looking for enterprise solutions?</p>
              <a href="#" className="text-[var(--color-primary-600)] font-medium hover:underline">+1 (800) 555-0199</a>
            </div>
          </div>
          
          <div className="glass-card p-6 flex items-start gap-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-lg shrink-0">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="font-bold text-[var(--color-text-main)]">Headquarters</h3>
              <p className="text-slate-500 text-sm mt-1">
                100 Innovation Drive<br />
                Suite 400<br />
                San Francisco, CA 94105
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-card p-6 md:p-8">
          <h2 className="text-2xl font-bold text-[var(--color-text-main)] mb-6">Send a Message</h2>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Message sent! (Mock)"); }}>
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-[var(--color-text-main)] mb-1">Full Name</label>
              <input type="text" id="name" className="input-field" placeholder="John Doe" required />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[var(--color-text-main)] mb-1">Work Email</label>
              <input type="email" id="email" className="input-field" placeholder="john@company.com" required />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-semibold text-[var(--color-text-main)] mb-1">Subject</label>
              <input type="text" id="subject" className="input-field" placeholder="How can we help?" required />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-[var(--color-text-main)] mb-1">Message</label>
              <textarea id="message" rows="4" className="input-field resize-none" placeholder="Provide details..." required></textarea>
            </div>
            <button type="submit" className="btn-primary w-full mt-2">
              <Send size={18} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
