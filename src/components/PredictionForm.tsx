import React, { useState } from 'react';
import { User, Calendar, Users, DollarSign, MapPin, Ship } from 'lucide-react';
import { PassengerData } from '../types/titanic';

interface PredictionFormProps {
  onPredict: (data: PassengerData) => void;
  onReset: () => void;
}

const PredictionForm: React.FC<PredictionFormProps> = ({ onPredict, onReset }) => {
  const [formData, setFormData] = useState<PassengerData>({
    pclass: 3,
    sex: 'male',
    age: 30,
    sibsp: 0,
    parch: 0,
    fare: 15,
    embarked: 'S',
    name: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof PassengerData, string>>>({});

  const validateForm = () => {
    const newErrors: Partial<Record<keyof PassengerData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (formData.age < 0 || formData.age > 120) {
      newErrors.age = 'Age must be between 0 and 120';
    }

    if (formData.sibsp < 0 || formData.sibsp > 10) {
      newErrors.sibsp = 'Number of siblings/spouses must be between 0 and 10';
    }

    if (formData.parch < 0 || formData.parch > 10) {
      newErrors.parch = 'Number of parents/children must be between 0 and 10';
    }

    if (formData.fare < 0 || formData.fare > 1000) {
      newErrors.fare = 'Fare must be between 0 and 1000';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onPredict(formData);
    }
  };

  const handleReset = () => {
    setFormData({
      pclass: 3,
      sex: 'male',
      age: 30,
      sibsp: 0,
      parch: 0,
      fare: 15,
      embarked: 'S',
      name: ''
    });
    setErrors({});
    onReset();
  };

  const updateFormData = (field: keyof PassengerData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
      <div className="flex items-center space-x-2 mb-6">
        <Ship className="w-5 h-5 text-blue-400" />
        <h3 className="text-xl font-semibold text-white">Passenger Information</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            <User className="w-4 h-4 inline mr-1" />
            Full Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => updateFormData('name', e.target.value)}
            className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
              errors.name ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-600 focus:border-blue-500 focus:ring-blue-500/20'
            }`}
            placeholder="Enter passenger name"
          />
          {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Passenger Class */}
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            Passenger Class
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((pclass) => (
              <button
                key={pclass}
                type="button"
                onClick={() => updateFormData('pclass', pclass as 1 | 2 | 3)}
                className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                  formData.pclass === pclass
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600'
                }`}
              >
                {pclass === 1 ? '1st Class' : pclass === 2 ? '2nd Class' : '3rd Class'}
              </button>
            ))}
          </div>
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            Gender
          </label>
          <div className="grid grid-cols-2 gap-2">
            {['male', 'female'].map((sex) => (
              <button
                key={sex}
                type="button"
                onClick={() => updateFormData('sex', sex as 'male' | 'female')}
                className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 capitalize ${
                  formData.sex === sex
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600'
                }`}
              >
                {sex}
              </button>
            ))}
          </div>
        </div>

        {/* Age */}
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            <Calendar className="w-4 h-4 inline mr-1" />
            Age
          </label>
          <input
            type="number"
            min="0"
            max="120"
            value={formData.age}
            onChange={(e) => updateFormData('age', parseInt(e.target.value) || 0)}
            className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
              errors.age ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-600 focus:border-blue-500 focus:ring-blue-500/20'
            }`}
            placeholder="Enter age"
          />
          {errors.age && <p className="text-red-400 text-sm mt-1">{errors.age}</p>}
        </div>

        {/* Family Members */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">
              <Users className="w-4 h-4 inline mr-1" />
              Siblings/Spouses
            </label>
            <input
              type="number"
              min="0"
              max="10"
              value={formData.sibsp}
              onChange={(e) => updateFormData('sibsp', parseInt(e.target.value) || 0)}
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                errors.sibsp ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-600 focus:border-blue-500 focus:ring-blue-500/20'
              }`}
            />
            {errors.sibsp && <p className="text-red-400 text-sm mt-1">{errors.sibsp}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">
              Parents/Children
            </label>
            <input
              type="number"
              min="0"
              max="10"
              value={formData.parch}
              onChange={(e) => updateFormData('parch', parseInt(e.target.value) || 0)}
              className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                errors.parch ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-600 focus:border-blue-500 focus:ring-blue-500/20'
              }`}
            />
            {errors.parch && <p className="text-red-400 text-sm mt-1">{errors.parch}</p>}
          </div>
        </div>

        {/* Fare */}
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            <DollarSign className="w-4 h-4 inline mr-1" />
            Ticket Fare (£)
          </label>
          <input
            type="number"
            min="0"
            max="1000"
            step="0.01"
            value={formData.fare}
            onChange={(e) => updateFormData('fare', parseFloat(e.target.value) || 0)}
            className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
              errors.fare ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-600 focus:border-blue-500 focus:ring-blue-500/20'
            }`}
            placeholder="Enter ticket fare"
          />
          {errors.fare && <p className="text-red-400 text-sm mt-1">{errors.fare}</p>}
        </div>

        {/* Embarked */}
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            <MapPin className="w-4 h-4 inline mr-1" />
            Port of Embarkation
          </label>
          <select
            value={formData.embarked}
            onChange={(e) => updateFormData('embarked', e.target.value as 'C' | 'Q' | 'S')}
            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:border-blue-500 focus:ring-blue-500/20 transition-all"
          >
            <option value="S">Southampton (S)</option>
            <option value="C">Cherbourg (C)</option>
            <option value="Q">Queenstown (Q)</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 shadow-lg shadow-blue-600/25"
          >
            Predict Survival
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-6 py-3 bg-slate-600/50 text-slate-200 rounded-lg font-medium hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500/20 transition-all duration-200 border border-slate-500"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default PredictionForm;