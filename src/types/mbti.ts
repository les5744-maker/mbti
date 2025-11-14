export type MBTIDimension = 'EI' | 'SN' | 'TF' | 'JP';

export interface Question {
  id: number;
  text: string;
  dimension: MBTIDimension;
  options: {
    text: string;
    score: number; // -2 to 2 (negative for first letter, positive for second)
  }[];
}

export interface MBTIResult {
  type: string;
  title: string;
  description: string;
  characteristics: string[];
  strengths: string[];
  weaknesses: string[];
  careers: string[];
}

export interface Scores {
  EI: number;
  SN: number;
  TF: number;
  JP: number;
}
