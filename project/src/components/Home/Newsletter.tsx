import React, { useState } from 'react';
import { Mail } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // In a real implementation, this would send the email to a server
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-16 bg-green-100">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-600 mb-6">
            <Mail className="h-8 w-8 text-white" />
          </div>
          
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Stay Updated on Sustainable Travel
          </h2>
          
          <p className="text-lg text-gray-700 mb-8">
            Subscribe to our newsletter for eco-friendly travel tips, destination spotlights, and exclusive GTG offers.
          </p>
          
          {subscribed ? (
            <div className="bg-green-600 text-white rounded-lg p-4">
              <p className="font-medium">Thanks for subscribing! Check your inbox soon for green travel inspiration.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-grow px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
          
          <p className="text-sm text-gray-600 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;