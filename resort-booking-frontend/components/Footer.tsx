import { Mail, MapPin, Phone } from 'lucide-react'
import React from 'react'
import SocialMedia from './SocialMedia'

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-bold mb-6">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5" />
                  <p>123 Street, Ernamkulam, Kerala</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5" />
                  <p>+1 (555) 123-4567</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5" />
                  <p>info@abcresort.com</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="hover:underline">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Rooms & Suites
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Activities
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Dining
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <SocialMedia />
          </div>

          <div className="border-t border-primary-foreground/20 pt-8 text-center">
            <p className="text-sm opacity-80">&copy; 2025 abc Resort. All rights reserved.</p>
          </div>
        </div>
      </footer>
  )
}

export default Footer