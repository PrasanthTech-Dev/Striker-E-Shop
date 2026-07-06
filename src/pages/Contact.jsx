import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Feedback submitted:', formData);
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col gap-12 animate-slide-up">
      <div className="text-center max-w-xl mx-auto">
        <h1 className="text-3xl font-heading font-extrabold text-text-main mb-3">Get in Touch</h1>
        <p className="text-text-muted text-sm">Have questions about our products or need assistance? Reach out to the Striker support team.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Contact Info Column */}
        <div className="md:col-span-5 bg-bg-card border border-border-card p-8 md:p-10 rounded-xl animate-slide-up stagger-1">
          <h2 className="text-xl font-bold text-text-main mb-3">Contact Information</h2>
          <p className="text-text-muted text-sm leading-relaxed mb-10">
            Reach out to us directly or fill in the form and we will get back to you within 24 hours.
          </p>

          <div className="flex flex-col gap-7">
            <div className="flex gap-4 items-start">
              <Mail className="text-brand-primary mt-1" size={20} />
              <div>
                <h4 className="text-sm font-semibold text-text-main">Email Support</h4>
                <p className="text-xs text-text-muted mt-0.5">support@striker.com</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <Phone className="text-brand-primary mt-1" size={20} />
              <div>
                <h4 className="text-sm font-semibold text-text-main">Call Center</h4>
                <p className="text-xs text-text-muted mt-0.5">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <MapPin className="text-brand-primary mt-1" size={20} />
              <div>
                <h4 className="text-sm font-semibold text-text-main">Headquarters</h4>
                <p className="text-xs text-text-muted mt-0.5">123 Innovation Way, Tech Suite 500, California</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="md:col-span-7 bg-bg-card border border-border-card p-8 md:p-10 rounded-xl animate-slide-up stagger-2">
          {submitted ? (
            <div className="text-center py-10 flex flex-col items-center gap-4 animate-scale-in">
              <span className="w-14 h-14 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center text-2xl animate-scale-in stagger-1">
                ✓
              </span>
              <h2 className="text-xl font-bold text-text-main">Message Sent!</h2>
              <p className="text-text-muted text-sm max-w-xs leading-relaxed">
                Thank you for reaching out. A Striker specialist will contact you shortly.
              </p>
              <button 
                onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                className="mt-2 border border-border-card hover:bg-border-card hover:border-brand-primary/20 text-text-main px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-semibold text-text-main">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="w-full px-4 py-2.5 bg-bg-base border border-border-card text-text-main rounded-lg text-sm focus:outline-none focus:border-brand-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-semibold text-text-main">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="striker@example.com"
                  className="w-full px-4 py-2.5 bg-bg-base border border-border-card text-text-main rounded-lg text-sm focus:outline-none focus:border-brand-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs font-semibold text-text-main">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Product Inquiry"
                  className="w-full px-4 py-2.5 bg-bg-base border border-border-card text-text-main rounded-lg text-sm focus:outline-none focus:border-brand-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-semibold text-text-main">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 bg-bg-base border border-border-card text-text-main rounded-lg text-sm focus:outline-none focus:border-brand-primary transition-colors resize-none"
                />
              </div>

              <button type="submit" className="bg-brand-primary hover:bg-brand-primary-hover text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_8px_20px_-6px_rgba(99,102,241,0.4)] shadow-sm mt-2 cursor-pointer group/send">
                <Send size={18} className="transition-transform duration-300 group-hover/send:translate-x-0.5 group-hover/send:-translate-y-0.5" /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
