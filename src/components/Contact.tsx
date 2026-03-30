import { Mail, Phone, MapPin, Send } from 'lucide-react';
import type { CompanyInfo } from '../lib/database.types';

interface ContactProps {
  companyInfo: CompanyInfo | null;
}

export function Contact({ companyInfo }: ContactProps) {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white py-16 sm:py-24" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Ready to start your import/export journey? Contact us today
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

            <div className="space-y-6">
              {companyInfo?.email && (
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-blue-600 p-3 rounded-lg">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold mb-1">Email</h4>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="text-blue-200 hover:text-white transition-colors"
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </div>
              )}

              {companyInfo?.phone && (
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-blue-600 p-3 rounded-lg">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold mb-1">Phone</h4>
                    <a
                      href={`tel:${companyInfo.phone}`}
                      className="text-blue-200 hover:text-white transition-colors"
                    >
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>
              )}

              {companyInfo?.address && (
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-blue-600 p-3 rounded-lg">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold mb-1">Address</h4>
                    <p className="text-blue-200">{companyInfo.address}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <h4 className="text-lg font-semibold mb-3">Business Hours</h4>
              <div className="space-y-2 text-blue-200">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span className="font-semibold">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span className="font-semibold">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-semibold">Closed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 text-gray-900">
            <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Your Company"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center transition-colors"
              >
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
