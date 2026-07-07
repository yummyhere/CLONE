import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, CheckCircle, ExternalLink, Calendar, BookOpen } from 'lucide-react';
import { RegistrationData } from '../types';

export default function ContactView() {
  const [formData, setFormData] = useState<RegistrationData>({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const courses = [
    "Urdu and Persian Poetry",
    "Islamic Calligraphy",
    "Geometric Art",
    "Pottery Making",
    "Gamla Gardening",
    "Scriptwriting",
    "Art Therapy",
    "Vocal Riyaz",
    "Yoga & Meditation"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.course) {
      alert('Please fill out all mandatory fields.');
      return;
    }

    setLoading(true);

    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      // Save submission to localStorage
      const registrations = JSON.parse(localStorage.getItem('dor_registrations') || '[]');
      registrations.push({
        ...formData,
        date: new Date().toISOString()
      });
      localStorage.setItem('dor_registrations', JSON.stringify(registrations));

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        course: '',
        message: '',
      });
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Google Maps URL centered on PECHS, Karachi, Pakistan
  const mapIframeUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14479.914902095066!2d67.05417562817293!3d24.864573177309995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33eeddf10811f%3A0xe67db740db381e4d!2sP.E.C.H.S.%20Block%202%20PECHS%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s";
  const mapExternalUrl = "https://www.google.com/maps/search/?api=1&query=Danish-o-Ramish+Business+Center+PECHS+Karachi";

  return (
    <div id="contact-view" className="bg-[#fcf9f2] py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Title Section */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#2c1a11] mb-4"
          >
            Get in touch
          </motion.h1>
          <div className="w-16 h-0.5 bg-[#d5be86] mx-auto mb-8"></div>
        </div>

        {/* Two Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form Container */}
          <div className="lg:col-span-7 bg-[#ebdcb9]/20 border border-[#ebdcb9]/40 p-6 md:p-10 rounded-2xl shadow-sm">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#2c1a11] mb-6">
              Get Registered
            </h2>
            <p className="font-sans text-sm text-[#2c1a11]/80 mb-8 font-light">
              Register for your favorite cultural arts, literature, or wellness sessions at Danish-o-Ramish.
            </p>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="registration-form"
                  onSubmit={handleSubmit} 
                  className="space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Name Input */}
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-[#2c1a11] font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 bg-[#fcf9f2] text-[#2c1a11] border border-[#ebdcb9]/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d5be86] focus:border-transparent font-sans text-sm md:text-base transition-all"
                      required
                      disabled={loading}
                    />
                  </div>

                  {/* Row of Email and Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Email */}
                    <div>
                      <label className="block font-sans text-xs uppercase tracking-widest text-[#2c1a11] font-semibold mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="yourname@email.com"
                        className="w-full px-4 py-3 bg-[#fcf9f2] text-[#2c1a11] border border-[#ebdcb9]/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d5be86] focus:border-transparent font-sans text-sm md:text-base transition-all"
                        required
                        disabled={loading}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block font-sans text-xs uppercase tracking-widest text-[#2c1a11] font-semibold mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g., 03313801071"
                        className="w-full px-4 py-3 bg-[#fcf9f2] text-[#2c1a11] border border-[#ebdcb9]/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d5be86] focus:border-transparent font-sans text-sm md:text-base transition-all"
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Course Dropdown */}
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-[#2c1a11] font-semibold mb-2">
                      Course / Session of Interest *
                    </label>
                    <div className="relative">
                      <select
                        name="course"
                        value={formData.course}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#fcf9f2] text-[#2c1a11] border border-[#ebdcb9]/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d5be86] focus:border-transparent font-sans text-sm md:text-base transition-all appearance-none cursor-pointer"
                        required
                        disabled={loading}
                      >
                        <option value="">Select the course you are applying for</option>
                        {courses.map((course, idx) => (
                          <option key={idx} value={course}>{course}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#2c1a11]/60">
                        <BookOpen className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-[#2c1a11] font-semibold mb-2">
                      Your Message or Words (Optional)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your notes, queries or expectations here..."
                      rows={4}
                      className="w-full px-4 py-3 bg-[#fcf9f2] text-[#2c1a11] border border-[#ebdcb9]/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d5be86] focus:border-transparent font-sans text-sm md:text-base transition-all resize-y"
                      disabled={loading}
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#2c1a11] hover:bg-[#3e2723] text-[#ebdcb9] hover:text-white font-serif font-bold text-base tracking-wider uppercase rounded-lg shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.99] cursor-pointer flex items-center justify-center"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="w-6 h-6 border-2 border-[#ebdcb9] border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      'Register Now'
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success-message"
                  className="p-8 text-center bg-white/70 border border-[#d5be86] rounded-xl flex flex-col items-center"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle className="w-16 h-16 text-green-600 mb-4" />
                  <h3 className="font-serif text-2xl font-bold text-[#2c1a11] mb-2">
                    Registration Submitted Successfully!
                  </h3>
                  <p className="font-sans text-sm text-[#2c1a11]/80 max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you for applying. Our admissions officer will contact you within 24-48 hours via your registered phone number or email address with scheduling details.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-[#2c1a11] hover:bg-[#3e2723] text-white font-serif font-bold text-sm rounded-lg cursor-pointer transition-all"
                  >
                    Submit Another Application
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Map & Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Interactive Map Container */}
            <div className="bg-[#ebdcb9]/20 border border-[#ebdcb9]/40 p-4 rounded-2xl shadow-sm">
              <div className="flex justify-between items-center mb-3 px-2">
                <span className="font-serif font-semibold text-sm text-[#2c1a11] flex items-center">
                  <MapPin className="w-4 h-4 mr-1 text-[#d5be86]" /> Location Map
                </span>
                <a 
                  href={mapExternalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-sans text-xs text-[#2c1a11] hover:text-[#d5be86] flex items-center gap-1 font-semibold underline cursor-pointer"
                >
                  Open in Maps <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              
              {/* Iframe Map */}
              <div className="relative w-full aspect-video md:aspect-square lg:aspect-4/3 rounded-xl overflow-hidden shadow-inner border border-gray-200">
                <iframe
                  title="PECHS Karachi Location Map"
                  src={mapIframeUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                ></iframe>
                {/* Floating "Open in Maps" Overlay button to match video visual elements exactly */}
                <div className="absolute top-3 left-3 z-10">
                  <a 
                    href={mapExternalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-white hover:bg-gray-100 text-[#2c1a11] font-sans text-xs font-semibold rounded-md shadow-md border border-gray-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    Open in Maps <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Notes / Schedule Card */}
            <div className="bg-[#ebdcb9]/15 border border-[#ebdcb9]/30 p-6 rounded-2xl space-y-4 text-[#2c1a11]">
              <h3 className="font-serif text-lg font-bold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#d5be86]" /> Standard Office Hours
              </h3>
              <ul className="space-y-2 font-sans text-sm font-light">
                <li className="flex justify-between border-b border-[#ebdcb9]/30 pb-2">
                  <span>Monday - Friday</span>
                  <span className="font-medium">10:00 AM - 08:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-[#ebdcb9]/30 pb-2">
                  <span>Saturday</span>
                  <span className="font-medium">11:00 AM - 06:00 PM</span>
                </li>
                <li className="flex justify-between text-gray-500 pb-1">
                  <span>Sunday</span>
                  <span className="font-semibold italic">Closed for Well-being</span>
                </li>
              </ul>
              <p className="font-sans text-xs italic text-[#2c1a11]/70 leading-normal pt-2 font-light">
                Note: Workshops, Rumi Reading groups and Sufi Riyaz sessions are held according to their customized schedule, including weekend evening events. Check your registered email for details.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
