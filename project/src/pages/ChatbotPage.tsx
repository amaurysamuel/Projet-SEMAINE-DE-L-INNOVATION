import React from 'react';
import Layout from '../components/Layout/Layout';
import ChatInterface from '../components/Chatbot/ChatInterface';
import InfoSidebar from '../components/Chatbot/InfoSidebar';

const ChatbotPage: React.FC = () => {
  return (
    <Layout>
      <section className="py-12 min-h-screen bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              AI Eco Trip Planner
            </h1>
            <p className="text-lg text-gray-600">
              Chat with our specialized AI assistant to plan your perfect eco-friendly trip. Tell us your preferences, and we'll create a sustainable travel itinerary tailored just for you.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="h-[600px]">
                <ChatInterface />
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <InfoSidebar />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ChatbotPage;