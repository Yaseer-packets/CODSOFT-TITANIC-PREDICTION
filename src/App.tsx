import React, { useState } from 'react';
import { Ship, Users, BarChart3, TrendingUp, Heart } from 'lucide-react';
import PredictionForm from './components/PredictionForm';
import DataInsights from './components/DataInsights';
import PredictionResult from './components/PredictionResult';
import { PassengerData, PredictionResult as PredictionResultType } from './types/titanic';
import { predictSurvival } from './utils/prediction';

function App() {
  const [currentView, setCurrentView] = useState<'predict' | 'insights'>('predict');
  const [predictionResult, setPredictionResult] = useState<PredictionResultType | null>(null);

  const handlePrediction = (passengerData: PassengerData) => {
    const result = predictSurvival(passengerData);
    setPredictionResult(result);
  };

  const resetPrediction = () => {
    setPredictionResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Header */}
      <header className="bg-slate-900/50 backdrop-blur-sm border-b border-blue-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Ship className="w-8 h-8 text-blue-400" />
              <div>
                <h1 className="text-2xl font-bold text-white">Titanic Survival Predictor</h1>
                <p className="text-blue-200 text-sm">ML-powered historical analysis</p>
              </div>
            </div>
            <nav className="flex space-x-4">
              <button
                onClick={() => setCurrentView('predict')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                  currentView === 'predict'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'text-blue-200 hover:bg-blue-800/30 hover:text-white'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>Predict</span>
              </button>
              <button
                onClick={() => setCurrentView('insights')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                  currentView === 'insights'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'text-blue-200 hover:bg-blue-800/30 hover:text-white'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Insights</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'predict' ? (
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Passenger Survival Prediction</h2>
                <p className="text-blue-200 leading-relaxed">
                  Enter passenger details to predict their likelihood of surviving the Titanic disaster. 
                  Our model analyzes historical patterns based on passenger class, age, gender, and other factors.
                </p>
              </div>
              <PredictionForm onPredict={handlePrediction} onReset={resetPrediction} />
            </div>
            <div>
              {predictionResult ? (
                <PredictionResult result={predictionResult} />
              ) : (
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50">
                  <div className="text-center">
                    <Users className="w-16 h-16 text-blue-400 mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-semibold text-white mb-2">Awaiting Passenger Data</h3>
                    <p className="text-blue-200">
                      Fill out the passenger information form to see survival prediction results.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <DataInsights />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/50 backdrop-blur-sm border-t border-blue-800/30 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center space-x-2 text-blue-200">
            <Heart className="w-4 h-4 text-red-400" />
            <p>Built with historical data from the RMS Titanic disaster of 1912</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;