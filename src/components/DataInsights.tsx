import React from 'react';
import { Users, Percent, TrendingUp, BarChart2 } from 'lucide-react';

const DataInsights: React.FC = () => {
  const survivalStats = [
    { category: 'Overall Survival Rate', value: '38.2%', description: '710 out of 1,316 passengers survived' },
    { category: 'Women Survival Rate', value: '74.2%', description: 'Women had significantly higher survival rates' },
    { category: 'Men Survival Rate', value: '18.9%', description: 'Men had lower survival rates due to "women and children first"' },
    { category: 'Children Survival Rate', value: '52.3%', description: 'Children under 16 had better survival chances' }
  ];

  const classSurvival = [
    { pclass: '1st Class', survived: 136, total: 216, rate: 63.0 },
    { pclass: '2nd Class', survived: 87, total: 158, rate: 55.1 },
    { pclass: '3rd Class', survived: 119, total: 709, rate: 16.8 }
  ];

  const ageGroups = [
    { group: '0-15', survived: 38, total: 83, rate: 45.8 },
    { group: '16-30', survived: 165, total: 452, rate: 36.5 },
    { group: '31-50', survived: 89, total: 259, rate: 34.4 },
    { group: '51+', survived: 19, total: 64, rate: 29.7 }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Titanic Survival Analysis</h2>
        <p className="text-blue-200 leading-relaxed max-w-3xl mx-auto">
          Comprehensive analysis of survival patterns from the RMS Titanic disaster. 
          These insights reveal the factors that influenced passenger survival rates during the tragedy.
        </p>
      </div>

      {/* Overall Statistics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {survivalStats.map((stat, index) => (
          <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center justify-between mb-3">
              <Users className="w-8 h-8 text-blue-400" />
              <Percent className="w-5 h-5 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-blue-200 font-medium text-sm mb-2">{stat.category}</p>
            <p className="text-slate-400 text-xs">{stat.description}</p>
          </div>
        ))}
      </div>

      {/* Class-based Survival */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
        <div className="flex items-center space-x-2 mb-6">
          <BarChart2 className="w-5 h-5 text-blue-400" />
          <h3 className="text-xl font-semibold text-white">Survival Rate by Passenger Class</h3>
        </div>
        
        <div className="space-y-4">
          {classSurvival.map((item, index) => (
            <div key={index} className="p-4 bg-slate-700/30 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-white font-medium">{item.pclass}</h4>
                <span className="text-blue-400 font-semibold">{item.rate}%</span>
              </div>
              <div className="w-full bg-slate-600 rounded-full h-2 mb-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${item.rate}%` }}
                />
              </div>
              <p className="text-slate-400 text-sm">
                {item.survived} survived out of {item.total} passengers
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Age Group Analysis */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="w-5 h-5 text-blue-400" />
          <h3 className="text-xl font-semibold text-white">Survival Rate by Age Group</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          {ageGroups.map((group, index) => (
            <div key={index} className="p-4 bg-slate-700/30 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-white font-medium">Ages {group.group}</h4>
                <span className="text-green-400 font-semibold">{group.rate}%</span>
              </div>
              <div className="w-full bg-slate-600 rounded-full h-2 mb-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-emerald-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${group.rate}%` }}
                />
              </div>
              <p className="text-slate-400 text-sm">
                {group.survived} survived out of {group.total} passengers
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
        <h3 className="text-xl font-semibold text-white mb-4">Key Historical Insights</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-blue-400 font-medium mb-2">Social Factors</h4>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>• Passenger class significantly influenced survival chances</li>
              <li>• First-class passengers had better access to lifeboats</li>
              <li>• Higher fares often correlated with better survival rates</li>
              <li>• Port of embarkation showed varying survival patterns</li>
            </ul>
          </div>
          <div>
            <h4 className="text-green-400 font-medium mb-2">Demographics</h4>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>• "Women and children first" policy heavily influenced outcomes</li>
              <li>• Family size affected survival chances in complex ways</li>
              <li>• Age groups showed distinct survival patterns</li>
              <li>• Crew members had lower survival rates than passengers</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataInsights;