import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-6">
              <Leaf className="h-8 w-8 text-green-400 mr-2" />
              <div>
                <span className="font-bold text-xl text-white">TUI</span>
                <span className="font-bold text-xl text-green-400 ml-1">GTG</span>
              </div>
            </div>
            <p className="text-gray-300 mb-6">
              Go To Green: TUI's commitment to sustainable travel. Discover eco-friendly destinations and reduce your carbon footprint while exploring the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-green-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-green-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-green-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-green-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-300 hover:text-green-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/destinations" className="text-gray-300 hover:text-green-400 transition-colors">Destinations</Link>
              </li>
              <li>
                <Link to="/eco-travel" className="text-gray-300 hover:text-green-400 transition-colors">Eco Travel</Link>
              </li>
              <li>
                <Link to="/chatbot" className="text-gray-300 hover:text-green-400 transition-colors">Trip Planner</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-green-400 transition-colors">About GTG</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-6">Eco Travel</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/eco-travel/carbon-offset" className="text-gray-300 hover:text-green-400 transition-colors">Carbon Offset Programs</Link>
              </li>
              <li>
                <Link to="/eco-travel/sustainable-stays" className="text-gray-300 hover:text-green-400 transition-colors">Sustainable Accommodations</Link>
              </li>
              <li>
                <Link to="/eco-travel/green-transportation" className="text-gray-300 hover:text-green-400 transition-colors">Green Transportation</Link>
              </li>
              <li>
                <Link to="/eco-travel/conservation" className="text-gray-300 hover:text-green-400 transition-colors">Conservation Travel</Link>
              </li>
              <li>
                <Link to="/eco-travel/certification" className="text-gray-300 hover:text-green-400 transition-colors">Eco Certifications</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-green-400 mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-300">123 Green Street, Eco City, 10001, Earth</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-green-400 mr-2 flex-shrink-0" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-green-400 mr-2 flex-shrink-0" />
                <span className="text-gray-300">contact@tuigtg.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-blue-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} TUI Group. All rights reserved. TUI GTG - Go To Green
            </p>
            <div className="flex space-x-6">
              <Link to="/terms" className="text-gray-400 text-sm hover:text-green-400 transition-colors">
                Terms & Conditions
              </Link>
              <Link to="/privacy" className="text-gray-400 text-sm hover:text-green-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/cookies" className="text-gray-400 text-sm hover:text-green-400 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;