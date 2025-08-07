import { PassengerData, PredictionResult } from '../types/titanic';

export const predictSurvival = (passenger: PassengerData): PredictionResult => {
  const factors: PredictionResult['factors'] = [];
  let survivalScore = 0.382; // Base survival rate
  
  // Gender factor (strongest predictor)
  if (passenger.sex === 'female') {
    survivalScore += 0.36;
    factors.push({
      factor: 'Female Gender',
      impact: 'positive',
      description: 'Women had a 74.2% survival rate due to "women and children first" evacuation protocol'
    });
  } else {
    survivalScore -= 0.19;
    factors.push({
      factor: 'Male Gender',
      impact: 'negative',
      description: 'Men had only an 18.9% survival rate as women and children were prioritized'
    });
  }

  // Passenger class factor
  if (passenger.pclass === 1) {
    survivalScore += 0.25;
    factors.push({
      factor: '1st Class Passenger',
      impact: 'positive',
      description: 'First-class passengers had 63% survival rate with better access to lifeboats'
    });
  } else if (passenger.pclass === 2) {
    survivalScore += 0.17;
    factors.push({
      factor: '2nd Class Passenger',
      impact: 'positive',
      description: 'Second-class passengers had 55.1% survival rate with moderate lifeboat access'
    });
  } else {
    survivalScore -= 0.22;
    factors.push({
      factor: '3rd Class Passenger',
      impact: 'negative',
      description: 'Third-class passengers had only 16.8% survival rate due to limited deck access'
    });
  }

  // Age factor
  if (passenger.age < 16) {
    survivalScore += 0.14;
    factors.push({
      factor: 'Child (Under 16)',
      impact: 'positive',
      description: 'Children had 52.3% survival rate as they were prioritized with women'
    });
  } else if (passenger.age > 60) {
    survivalScore -= 0.08;
    factors.push({
      factor: 'Elderly (Over 60)',
      impact: 'negative',
      description: 'Elderly passengers faced mobility challenges during evacuation'
    });
  }

  // Family size factor
  const familySize = passenger.sibsp + passenger.parch;
  if (familySize === 0) {
    survivalScore -= 0.05;
    factors.push({
      factor: 'Traveling Alone',
      impact: 'negative',
      description: 'Solo travelers had slightly lower survival rates than those with small families'
    });
  } else if (familySize >= 1 && familySize <= 3) {
    survivalScore += 0.05;
    factors.push({
      factor: 'Small Family Group',
      impact: 'positive',
      description: 'Small family groups (1-3 members) had better survival coordination'
    });
  } else if (familySize > 4) {
    survivalScore -= 0.10;
    factors.push({
      factor: 'Large Family Group',
      impact: 'negative',
      description: 'Large families faced coordination challenges during emergency evacuation'
    });
  }

  // Fare factor
  if (passenger.fare > 100) {
    survivalScore += 0.08;
    factors.push({
      factor: 'High Fare (£100+)',
      impact: 'positive',
      description: 'Higher fare often indicated better cabin location and lifeboat access'
    });
  } else if (passenger.fare < 10) {
    survivalScore -= 0.06;
    factors.push({
      factor: 'Low Fare (<£10)',
      impact: 'negative',
      description: 'Lower fare typically meant accommodation in lower decks with limited access'
    });
  }

  // Embarkation port factor
  if (passenger.embarked === 'C') {
    survivalScore += 0.03;
    factors.push({
      factor: 'Embarked at Cherbourg',
      impact: 'positive',
      description: 'Cherbourg passengers often had higher-class tickets with better survival rates'
    });
  } else if (passenger.embarked === 'Q') {
    survivalScore -= 0.02;
    factors.push({
      factor: 'Embarked at Queenstown',
      impact: 'negative',
      description: 'Queenstown passengers were predominantly third-class with lower survival rates'
    });
  }

  // Ensure survival score is between 0 and 1
  survivalScore = Math.max(0, Math.min(1, survivalScore));

  // Determine if survived (threshold around 0.5)
  const survived = survivalScore > 0.5;
  const confidence = survived ? survivalScore * 100 : (1 - survivalScore) * 100;

  // Determine risk level
  let riskLevel: 'low' | 'medium' | 'high';
  if (confidence >= 75) {
    riskLevel = 'low';
  } else if (confidence >= 55) {
    riskLevel = 'medium';
  } else {
    riskLevel = 'high';
  }

  return {
    survived,
    confidence,
    factors,
    riskLevel
  };
};