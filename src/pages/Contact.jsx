import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

/**
 * Contact Page
 * Contact form, Google Maps placeholder, address/phone/email info
 */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      lines: ['Lakeside-6, Baidam', 'Pokhara, Nepal 33700'],
    },
    {
      icon: Phone,
      title: 'Phone',
      lines: ['+977 61-234567', '+977 98-12345678'],
    },
    {
      icon: Mail,
      title: 'Email',
      lines: ['info@farmhouseresort.com', 'bookings@farmhouseresort.com'],
    },
    {
      icon: Clock,
      title: 'Front Desk',
      lines: ['24/7 Available', 'Check-in: 2:00 PM | Check-out: 12:00 PM'],
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              Contact <span className="text-terracotta-light">Us</span>
            </h1>
            <p className="mt-4 text-gray-300 max-w-xl mx-auto">
              We'd love to hear from you. Reach out for reservations, inquiries,
              or just to say hello.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatedSection direction="left">
                <h2 className="font-heading text-2xl font-bold text-gray-900">
                  Get in Touch
                </h2>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                  Whether you want to make a reservation, ask about our facilities,
                  or plan a special event, we're here to help.
                </p>
              </AnimatedSection>

              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <AnimatedSection key={info.title} delay={index * 0.1} direction="left">
                      <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="p-2.5 bg-cream rounded-lg text-teal shrink-0">
                          <Icon size={20} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 text-sm">{info.title}</h3>
                          {info.lines.map((line, i) => (
                            <p key={i} className="text-sm text-gray-600 mt-0.5">
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    </AnimatedSection>
                  );
                })}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <AnimatedSection direction="right">
                <div className="bg-white rounded-2xl shadow-lg p-6 lg:p-8">
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Send size={28} className="text-teal" />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-gray-900">
                        Message Sent!
                      </h3>
                      <p className="mt-2 text-gray-600 text-sm">
                        We'll get back to you within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">
                        Send Us a Message
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">
                            Your Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="John Doe"
                            className="w-full px-4 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">
                            Email
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="john@example.com"
                            className="w-full px-4 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">
                          Subject
                        </label>
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          placeholder="Reservation inquiry"
                          className="w-full px-4 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          placeholder="Tell us how we can help..."
                          className="w-full px-4 py-2.5 bg-cream border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal transition-all resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 py-3 bg-terracotta text-white font-semibold rounded-lg hover:bg-terracotta-dark transition-colors duration-300 shadow-md"
                      >
                        <Send size={16} /> Send Message
                      </button>
                    </form>
                  )}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Placeholder */}
      <section className="h-80 lg:h-96 bg-gray-200 relative">
        <iframe
          title="Farmhouse Resort Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.8981066451!2d83.9535!3d28.2096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDEyJzM0LjYiTiA4M8KwNTcnMTIuNiJF!5e0!3m2!1sen!2snp!4v1!5m2!1sen!2snp"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale hover:grayscale-0 transition-all duration-500"
        />
      </section>
    </div>
  );
};

export default Contact;
