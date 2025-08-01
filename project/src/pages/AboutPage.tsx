import React from 'react';
import Layout from '../components/Layout/Layout';
import { Link } from 'react-router-dom';
import { Leaf, Award, Calendar, Target, Sparkles, ArrowRight } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-600 mb-6">
              <Leaf className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About TUI <span className="text-green-400">GTG</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Go To Green: TUI's commitment to transforming the travel industry through sustainable practices and eco-conscious adventures.
            </p>
          </div>
        </div>
      </section>
      
      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg" 
                alt="Sustainable Travel" 
                className="rounded-xl shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Our Mission & Vision</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-green-100 p-3 rounded-full mr-4 mt-1">
                    <Target className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-blue-900 mb-2">Mission</h3>
                    <p className="text-gray-700">
                      To transform travel into a force for environmental good by making sustainable options the default, not the exception. We aim to reduce the carbon footprint of tourism while enhancing experiences through authentic, responsible adventures.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-green-100 p-3 rounded-full mr-4 mt-1">
                    <Sparkles className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-blue-900 mb-2">Vision</h3>
                    <p className="text-gray-700">
                      A world where travel nurtures rather than depletes our planet's resources. We envision a future where travelers routinely choose eco-friendly options, local communities thrive from sustainable tourism, and natural environments are preserved for generations to come.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Story */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">Our Story</h2>
            <p className="text-lg text-gray-700 mb-12">
              TUI GTG (Go To Green) was born from a recognition that the travel industry needed to fundamentally change its approach to environmental responsibility. As a leader in global tourism, TUI recognized its unique position to drive this transformation.
            </p>
            
            <div className="relative border-l-4 border-green-600 pl-8 py-4 space-y-12">
              <div className="relative">
                <div className="absolute -left-10 top-0 w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-white" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">2020</h3>
                <p className="text-gray-700">
                  Initial research and development of the GTG concept began, prompted by growing evidence of tourism's environmental impact and increasing consumer demand for sustainable options.
                </p>
              </div>
              
              <div className="relative">
                <div className="absolute -left-10 top-0 w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-white" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">2022</h3>
                <p className="text-gray-700">
                  TUI GTG was officially launched as a dedicated division focused exclusively on eco-friendly travel offerings. Initial partnerships were established with leading conservation organizations and sustainable accommodation providers.
                </p>
              </div>
              
              <div className="relative">
                <div className="absolute -left-10 top-0 w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-white" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">2023</h3>
                <p className="text-gray-700">
                  Expansion of the GTG platform to include comprehensive carbon offsetting, destination-specific conservation initiatives, and the integration of AI technology to help travelers plan personalized eco-friendly adventures.
                </p>
              </div>
              
              <div className="relative">
                <div className="absolute -left-10 top-0 w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-white" />
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">2025</h3>
                <p className="text-gray-700">
                  TUI GTG continues to lead the industry in sustainable travel innovation, with a growing portfolio of destinations and a commitment to achieving net-zero operations by 2030.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Achievements */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">Our Achievements</h2>
            <p className="text-lg text-gray-600">
              Through our commitment to sustainable travel, we've reached significant milestones that demonstrate the positive impact of our approach.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">25k+</div>
              <p className="text-gray-700">Tons of CO₂ offset</p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">15+</div>
              <p className="text-gray-700">Conservation projects funded</p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">98%</div>
              <p className="text-gray-700">Customer satisfaction rate</p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">30+</div>
              <p className="text-gray-700">Eco-certified destination partners</p>
            </div>
          </div>
          
          <div className="max-w-3xl mx-auto mt-16">
            <h3 className="text-xl font-bold text-blue-900 mb-6 text-center">Awards & Recognition</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <Award className="h-6 w-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800 mb-1">Sustainable Tourism Award 2023</h4>
                  <p className="text-sm text-gray-600">World Travel Market</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Award className="h-6 w-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800 mb-1">Green Innovation in Travel 2024</h4>
                  <p className="text-sm text-gray-600">International Tourism Association</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Award className="h-6 w-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800 mb-1">Carbon Reduction Excellence</h4>
                  <p className="text-sm text-gray-600">Global Sustainable Business Awards</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Award className="h-6 w-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-800 mb-1">Best Eco-Tourism Initiative</h4>
                  <p className="text-sm text-gray-600">Responsible Travel Awards</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Join Our Green Travel Movement</h2>
            <p className="text-xl mb-8">
              Experience the difference of truly sustainable travel with TUI GTG. Your journey towards eco-conscious adventures starts here.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/destinations" 
                className="inline-flex items-center px-6 py-3 bg-white text-green-600 font-medium rounded-full hover:bg-gray-100 transition-colors"
              >
                <span>Explore Destinations</span>
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
              <Link 
                to="/chatbot" 
                className="inline-flex items-center px-6 py-3 bg-blue-900 text-white font-medium rounded-full hover:bg-blue-800 transition-colors"
              >
                <span>Plan Your Trip</span>
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;