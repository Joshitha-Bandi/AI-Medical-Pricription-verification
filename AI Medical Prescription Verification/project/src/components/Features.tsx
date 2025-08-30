import React from 'react';
import { AlertTriangle, Users, Pill, FileText, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: AlertTriangle,
      title: 'Drug Interaction Detection',
      description: 'Identifies and flags harmful interactions between multiple drugs using comprehensive medical databases.',
      color: 'red'
    },
    {
      icon: Users,
      title: 'Age-Specific Dosage Recommendations',
      description: 'Provides accurate dosages based on patient age and drug safety profiles for optimal treatment.',
      color: 'blue'
    },
    {
      icon: Pill,
      title: 'Alternative Medication Suggestions',
      description: 'Suggests safer or equivalent drugs when interactions or contraindications are identified.',
      color: 'green'
    },
    {
      icon: FileText,
      title: 'NLP-Based Information Extraction',
      description: 'Extracts structured drug details from unstructured medical text using advanced NLP models.',
      color: 'purple'
    },
    {
      icon: Zap,
      title: 'Real-Time Analysis',
      description: 'Provides instant drug analysis and recommendations for healthcare providers and patients.',
      color: 'yellow'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      red: { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200' },
      green: { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200' },
      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200' }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Advanced Medical AI Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive solution combines multiple AI technologies to ensure 
            medication safety and optimize patient care outcomes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const colors = getColorClasses(feature.color);
            const Icon = feature.icon;
            
            return (
              <div
                key={index}
                className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${colors.border} hover:scale-105`}
              >
                <div className={`${colors.bg} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className={`h-8 w-8 ${colors.text}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;