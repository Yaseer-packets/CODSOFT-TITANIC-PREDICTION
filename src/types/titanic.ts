export interface PassengerData {
  pclass: 1 | 2 | 3;
  sex: 'male' | 'female';
  age: number;
  sibsp: number;
  parch: number;
  fare: number;
  embarked: 'C' | 'Q' | 'S';
  name: string;
}

export interface PredictionResult {
  survived: boolean;
  confidence: number;
  factors: {
    factor: string;
    impact: 'positive' | 'negative' | 'neutral';
    description: string;
  }[];
  riskLevel: 'low' | 'medium' | 'high';
}