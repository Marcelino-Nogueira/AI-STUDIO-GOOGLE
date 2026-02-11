
export type UserRole = 'admin' | 'agency' | 'user';

export type GenerationLevel = 'flash' | 'pro' | 'ultra' | 'smart';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  plan: 'Free' | 'Pro' | 'Enterprise';
  credits: number;
}

export interface AIConfig {
  selectedLevel: GenerationLevel;
  autoOptimize: boolean;
}

export interface VisualDNA {
  cameraAngle: string;
  lightingType: string;
  composition: string;
  colorPalette: string[];
  depthOfField: string;
  advertisingStyle: string;
  emotionalMood: string;
  structuralElements: string[];
}

export interface GenerationRequest {
  dna: VisualDNA;
  targetProduct: string;
  targetPerson: string;
  targetBrand: string;
  additionalInstructions: string;
  imageSize: '1K' | '2K' | '4K';
  level: GenerationLevel;
}

export interface HistoricalImage {
  id: string;
  url: string;
  dna: VisualDNA;
  request: Omit<GenerationRequest, 'dna' | 'level'> & { level: GenerationLevel };
  isFavorite: boolean;
  timestamp: number;
  costInCredits: number;
}

export enum AppSection {
  Dashboard = 'dashboard',
  Analysis = 'analysis',
  Generation = 'generation',
  History = 'history',
  SystemSettings = 'settings',
  Architecture = 'architecture',
  Monetization = 'monetization',
  Roadmap = 'roadmap',
  Admin = 'admin',
  Account = 'account'
}
