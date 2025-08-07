import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { PredictionResult as PredictionResultType } from '../types/titanic';

interface PredictionResultProps {
  result: PredictionResultType;
}

const PredictionResult: React.FC<PredictionResultProps> = ({ result }) => {
  const { survived, confidence, factors, riskLevel } = result;

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-400 bg-green-400/10 border-green-400/30';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
      case 'high': return 'text-red-400 bg-red-400/10 border-red-400/30';
      default: return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
    }
  };

  const getConfidenceColor = (conf: number) => {
    if (conf >= 80) return 'text-green-400';
    if (conf >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="space-y-6">
      {/* Main Result */}
      <div className={`bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border ${
        survived ? 'border-green-500/30' : 'border-red-500/30'
      }`}>
        <div className="text-center">
          {survived ? (
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
          ) : (
            <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          )}
          
          <h3 className={`text-2xl font-bold mb-2 ${survived ? 'text-green-400' : 'text-red-400'}`}>
            {survived ? 'Likely to Survive' : 'Unlikely to Survive'}
          </h3>
          
          <div className="mb-4">
            <p className="text-slate-300 mb-2">Prediction Confidence</p>
            <div className="w-full bg-slate-700 rounded-full h-3 mb-2">
              <div 
                className={`h-3 rounded-full transition-all duration-500 ${
                  survived ? 'bg-gradient-to-r from-green-500 to-green-400' : 'bg-gradient-to-r from-red-500 to-red-400'
                }`}
                style={{ width: `${confidence}%` }}
              />
            </div>
            <p className={`text-lg font-semibold ${getConfidenceColor(confidence)}`}>
              {confidence.toFixed(1)}%
            </p>
          </div>

          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getRiskColor(riskLevel)}`}>
            <AlertTriangle className="w-4 h-4 mr-1" />
            {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Risk
          </div>
        </div>
      </div>

      {/* Contributing Factors */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
        <h4 className="text-lg font-semibold text-white mb-4">Contributing Factors</h4>
        <div className="space-y-3">
          {factors.map((factor, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-slate-700/30 rounded-lg">
              <div className="flex-shrink-0 mt-0.5">
                {factor.impact === 'positive' ? (
                  <TrendingUp className="w-4 h-4 text-green-400" />
                ) : factor.impact === 'negative' ? (
                  <TrendingDown className="w-4 h-4 text-red-400" />
                ) : (
                  <div className="w-4 h-4 bg-yellow-400 rounded-full" />
                )}
              </div>
              <div className="flex-1">
                <p className={`font-medium text-sm ${
                  factor.impact === 'positive' ? 'text-green-400' : 
                  factor.impact === 'negative' ? 'text-red-400' : 'text-yellow-400'
                }`}>
                  {factor.factor}
                </p>
                <p className="text-slate-300 text-sm">{factor.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Historical Context */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
        <h4 className="text-lg font-semibold text-white mb-3">Historical Context</h4>
        <div className="text-sm text-slate-300 leading-relaxed">
          <p className="mb-2">
            This prediction is based on historical data from the RMS Titanic disaster of April 14-15, 1912. 
            The model analyzes patterns from the {survived ? '710 survivors' : '1,514 casualties'} among the 2,224 passengers and crew aboard.
          </p>
          <p>
            Key survival factors included passenger class, gender, age, and family connections. 
            Women and children were prioritized during evacuation, and first-class passengers had better access to lifeboats.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;