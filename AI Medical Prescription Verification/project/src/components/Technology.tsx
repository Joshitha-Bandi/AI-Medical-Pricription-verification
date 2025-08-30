import React from 'react';
import { Brain, Code, Database, Cloud } from 'lucide-react';

const Technology = () => {
  const technologies = [
    {
      category: 'AI & Machine Learning',
      icon: Brain,
      items: ['IBM Watson', 'Hugging Face Transformers', 'Natural Language Processing', 'Deep Learning Models'],
      color: 'blue'
    },
    {
      category: 'Backend Development',
      icon: Code,
      items: ['FastAPI', 'Python', 'RESTful APIs', 'Async Processing'],
      color: 'green'
    },
    {
      category: 'Frontend & UI',
      icon: Cloud,
      items: ['Streamlit', 'Interactive Dashboards', 'Real-time Updates', 'Responsive Design'],
      color: 'purple'
    },
    {
      category: 'Data & Integration',
      icon: Database,
      items: ['Drug Databases', 'Medical APIs', 'Data Processing', 'Security Protocols'],
      color: 'orange'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: { bg: 'bg-blue-600', light: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
      green: { bg: 'bg-green-600', light: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
      purple: { bg: 'bg-purple-600', light: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
      orange: { bg: 'bg-orange-600', light: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="technology" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Technology Stack
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built with cutting-edge AI technologies and modern development frameworks 
            for reliability and scalability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            const colors = getColorClasses(tech.color);
            
            return (
              <div
                key={index}
                className={`${colors.light} p-6 rounded-2xl border-2 ${colors.border} hover:shadow-lg transition-all duration-300`}
              >
                <div className={`${colors.bg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">{tech.category}</h3>
                <ul className="space-y-2">
                  {tech.items.map((item, itemIndex) => (
                    <li key={itemIndex} className={`text-sm ${colors.text} flex items-center`}>
                      <div className={`w-2 h-2 ${colors.bg} rounded-full mr-2`}></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Hackathon Architecture</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
              <h4 className="font-semibold mb-2">Frontend Layer</h4>
              <p className="text-sm opacity-90">Streamlit interface for user interaction and data visualization</p>
            </div>
            <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
              <h4 className="font-semibold mb-2">API Layer</h4>
              <p className="text-sm opacity-90">FastAPI backend handling requests and AI model integration</p>
            </div>
            <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
              <h4 className="font-semibold mb-2">AI Layer</h4>
              <p className="text-sm opacity-90">IBM Watson and Hugging Face models for intelligent analysis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;