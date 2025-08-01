import React, { useState, useRef, useEffect } from 'react';
import { Send, Trash, Sparkles } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const ChatInterface: React.FC = () => {
  const { chatMessages, addChatMessage, clearChatMessages, loading, setLoading } = useAppContext();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const callGeminiWithRetry = async (requestBody: any, maxRetries = 3) => {
    const apiKey = 'AIzaSyDUAMb4z-TII1OX_v45NTB06CJ3bU86W8M';
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(requestBody)
        });

        if (response.status === 429) {
          // Rate limit exceeded, wait before retrying
          if (attempt < maxRetries - 1) {
            const delay = Math.pow(2, attempt) * 1000; // Exponential backoff: 1s, 2s, 4s
            console.log(`Rate limit hit, retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries})`);
            await sleep(delay);
            continue;
          } else {
            throw new Error('Rate limit exceeded. Please try again in a few minutes.');
          }
        }

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response;
      } catch (error) {
        if (attempt === maxRetries - 1) {
          throw error;
        }
        // For other errors, wait a bit before retrying
        await sleep(1000);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    
    // Add user message
    addChatMessage({
      text: input,
      sender: 'user'
    });
    
    const userInput = input;
    setInput('');
    setLoading(true);
    
    try {
      const systemPrompt = `You are a travel assistant for TUI GTG (Go To Green), specializing in eco-friendly and sustainable travel. 
      Help users plan environmentally conscious trips, suggest green destinations, and provide advice on reducing their carbon footprint while traveling. 
      Focus on sustainable accommodations, low-impact transportation options, and responsible tourism practices.
      Be friendly, professional, and always emphasize the environmental benefits of suggested options.`;

      // Build conversation history for Gemini
      const conversationHistory = chatMessages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));

      const requestBody = {
        contents: [
          {
            role: 'user',
            parts: [{ text: systemPrompt }]
          },
          ...conversationHistory,
          {
            role: 'user',
            parts: [{ text: userInput }]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 500
        }
      };

      const response = await callGeminiWithRetry(requestBody);
      const data = await response.json();
      
      if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        addChatMessage({
          text: data.candidates[0].content.parts[0].text.trim(),
          sender: 'bot'
        });
      } else {
        throw new Error('Invalid response format from Gemini');
      }
    } catch (error) {
      console.error('Error calling Gemini:', error);
      let errorMessage = "I apologize, but I'm having trouble connecting to the service right now. Please try again in a moment.";
      
      if (error instanceof Error) {
        if (error.message.includes('Rate limit exceeded')) {
          errorMessage = "I'm currently experiencing high demand. Please wait a few minutes before trying again.";
        } else if (error.message.includes('API key')) {
          errorMessage = "The chatbot service is not properly configured. Please contact support.";
        }
      }
      
      addChatMessage({
        text: errorMessage,
        sender: 'bot'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Chat Header */}
      <div className="bg-blue-900 text-white px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Sparkles className="h-6 w-6 text-green-400 mr-3" />
          <h2 className="text-xl font-semibold">GTG Eco Trip Planner</h2>
        </div>
        <button 
          onClick={clearChatMessages}
          className="p-2 hover:bg-blue-800 rounded-full transition-colors"
          title="Clear conversation"
        >
          <Trash className="h-5 w-5" />
        </button>
      </div>
      
      {/* Chat Messages */}
      <div className="flex-grow overflow-y-auto p-6">
        {chatMessages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <Sparkles className="h-12 w-12 text-green-600 mb-4" />
            <h3 className="text-xl font-bold text-blue-900 mb-2">Welcome to the GTG Eco Trip Planner</h3>
            <p className="text-gray-600 mb-4 max-w-md">
              I'm here to help you plan your perfect eco-friendly adventure. Tell me about your travel preferences and sustainability goals!
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
              <button 
                onClick={() => setInput("What eco-friendly destinations do you recommend?")}
                className="text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                "What eco-friendly destinations do you recommend?"
              </button>
              <button 
                onClick={() => setInput("How can I reduce my carbon footprint while traveling?")}
                className="text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                "How can I reduce my carbon footprint while traveling?"
              </button>
              <button 
                onClick={() => setInput("I want to plan a sustainable family vacation")}
                className="text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                "I want to plan a sustainable family vacation"
              </button>
              <button 
                onClick={() => setInput("What's the most eco-friendly way to travel to Thailand?")}
                className="text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                "What's the most eco-friendly way to travel to Thailand?"
              </button>
            </div>
          </div>
        ) : (
          <>
            {chatMessages.map((message) => (
              <div 
                key={message.id}
                className={`mb-4 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`rounded-lg px-4 py-3 max-w-[80%] ${
                    message.sender === 'user' 
                      ? 'bg-blue-900 text-white' 
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="mb-4 flex justify-start">
                <div className="bg-gray-100 text-gray-800 rounded-lg px-4 py-3">
                  <div className="flex space-x-2">
                    <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Chat Input */}
      <div className="border-t border-gray-200 p-4">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about eco-friendly travel options..."
            className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
            disabled={loading}
          />
          <button
            type="submit"
            className={`px-4 py-2 rounded-lg font-medium flex items-center justify-center ${
              loading || !input.trim() 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-green-600 text-white hover:bg-green-700'
            } transition-colors`}
            disabled={loading || !input.trim()}
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
        <p className="text-xs text-gray-500 mt-2">
          Powered by Google Gemini to help you plan sustainable travel experiences.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;