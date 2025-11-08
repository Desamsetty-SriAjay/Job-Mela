import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Job Mela
            </h3>
            <p className="text-gray-400 text-sm">
              Find your dream job or the perfect candidate. Join thousands of professionals today.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-white transition-colors">Home</Link>
              <Link to="/jobs" className="block text-gray-400 hover:text-white transition-colors">Browse Jobs</Link>
              <Link to="/resume-analyzer" className="block text-gray-400 hover:text-white transition-colors">Resume Analyzer</Link>
              <Link to="/postjob" className="block text-gray-400 hover:text-white transition-colors">Post a Job</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <div className="space-y-2">
              <a href="#" className="block text-gray-400 hover:text-white transition-colors">Help Center</a>
              <a href="#" className="block text-gray-400 hover:text-white transition-colors">Contact Us</a>
              <a href="#" className="block text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="block text-gray-400 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>

          {/* Contact */}
         <div>
  <h4 className="font-semibold mb-4">Contact</h4>
  <div className="space-y-2 text-gray-400">
    <p>contact@jobmela.com</p>
    <p>+91 98765 43210</p>
    <p>Plot No. 45, Hitech City Main Road,<br />Madhapur, Hyderabad, Telangana - 500081</p>
  </div>
</div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; 2025 Job Mela. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;