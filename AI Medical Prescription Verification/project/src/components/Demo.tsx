import React, { useState } from 'react';
import { Search, AlertTriangle, CheckCircle, Clock, User, FileText, Brain } from 'lucide-react';

const Demo = () => {
  const [activeTab, setActiveTab] = useState('interaction');
  const [drugInput, setDrugInput] = useState('');
  const [ageInput, setAgeInput] = useState('');

  const mockInteractions = [
    {
      drugs: ['Warfarin', 'Aspirin'],
      severity: 'High',
      description: 'Increased risk of bleeding when taken together',
      recommendation: 'Monitor INR levels closely'
    },
    {
      drugs: ['Metformin', 'Ibuprofen'],
      severity: 'Moderate',
      description: 'May affect kidney function',
      recommendation: 'Consider alternative pain relief'
    }
  ];

  const mockAlternatives = [
    {
      original: 'Ibuprofen',
      alternatives: ['Acetaminophen', 'Topical NSAIDs', 'Physical therapy'],
      reason: 'Safer for patients with kidney concerns'
    }
  ];

  const tabs = [
    { id: 'interaction', label: 'Drug Interactions', icon: AlertTriangle },
    { id: 'dosage', label: 'Age-Specific Dosage', icon: User },
    { id: 'alternatives', label: 'Alternatives', icon: CheckCircle },
    { id: 'nlp', label: 'NLP Extraction', icon: FileText }
  ];

  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Interactive System Demo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience our AI-powered medical verification system in action
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600 shadow-md'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Demo Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100">
          {activeTab === 'interaction' && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
                Drug Interaction Detection
              </h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Enter medications (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={drugInput}
                    onChange={(e) => setDrugInput(e.target.value)}
                    placeholder="e.g., Warfarin, Aspirin, Metformin"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                    <Search className="h-4 w-4 mr-2" />
                    Analyze Interactions
                  </button>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Detected Interactions:</h4>
                  {mockInteractions.map((interaction, index) => (
                    <div key={index} className={`p-4 rounded-lg border-l-4 ${
                      interaction.severity === 'High' ? 'bg-red-50 border-red-500' : 'bg-yellow-50 border-yellow-500'
                    }`}>
                      <div className="flex items-center mb-2">
                        <span className={`text-sm font-semibold ${
                          interaction.severity === 'High' ? 'text-red-700' : 'text-yellow-700'
                        }`}>
                          {interaction.severity} Risk
                        </span>
                      </div>
                      <p className="font-medium text-gray-900">{interaction.drugs.join(' + ')}</p>
                      <p className="text-sm text-gray-600 mt-1">{interaction.description}</p>
                      <p className="text-sm font-medium text-blue-600 mt-2">{interaction.recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'dosage' && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <User className="h-6 w-6 text-blue-600 mr-3" />
                Age-Specific Dosage Calculator
              </h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Patient Age</label>
                    <input
                      type="number"
                      value={ageInput}
                      onChange={(e) => setAgeInput(e.target.value)}
                      placeholder="Enter age"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Medication</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option value="">Select medication</option>
                      <option value="acetaminophen">Acetaminophen</option>
                      <option value="ibuprofen">Ibuprofen</option>
                      <option value="metformin">Metformin</option>
                    </select>
                  </div>
                  <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    Calculate Dosage
                  </button>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-4">Recommended Dosage:</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Adult (18-65 years):</span>
                      <span className="font-semibold text-green-700">500mg every 6 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Maximum daily:</span>
                      <span className="font-semibold text-green-700">3000mg</span>
                    </div>
                    <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
                      <p className="text-sm text-blue-700">
                        <strong>Note:</strong> Dosage adjusted for adult patients. Monitor liver function for prolonged use.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'alternatives' && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                Alternative Medication Suggestions
              </h3>
              
              <div className="space-y-6">
                {mockAlternatives.map((alt, index) => (
                  <div key={index} className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border border-green-200">
                    <div className="mb-4">
                      <h4 className="text-lg font-semibold text-gray-900">Original Medication:</h4>
                      <p className="text-blue-600 font-medium">{alt.original}</p>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="text-lg font-semibold text-gray-900">Safer Alternatives:</h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {alt.alternatives.map((alternative, altIndex) => (
                          <span
                            key={altIndex}
                            className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {alternative}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-white p-3 rounded border border-green-200">
                      <p className="text-sm text-gray-700">
                        <strong>Reason:</strong> {alt.reason}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'nlp' && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FileText className="h-6 w-6 text-purple-600 mr-3" />
                NLP-Based Drug Information Extraction
              </h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Medical Text Input
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Patient should take Metformin 500mg twice daily with meals for diabetes management..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 resize-none"
                  />
                  <button className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center">
                    <Brain className="h-4 w-4 mr-2" />
                    Extract Information
                  </button>
                </div>

                <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                  <h4 className="font-semibold text-purple-900 mb-4">Extracted Information:</h4>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Drug Name:</span>
                      <span className="ml-2 text-purple-700 font-semibold">Metformin</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Dosage:</span>
                      <span className="ml-2 text-purple-700 font-semibold">500mg</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Frequency:</span>
                      <span className="ml-2 text-purple-700 font-semibold">Twice daily</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Instructions:</span>
                      <span className="ml-2 text-purple-700 font-semibold">With meals</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Condition:</span>
                      <span className="ml-2 text-purple-700 font-semibold">Diabetes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Demo;