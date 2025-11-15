
export type Role = 'user' | 'model' | 'error';

export interface Message {
  id: string;
  role: Role;
  text: string;
  image?: string; // base64 data URL for display
}

export enum FeatureMode {
  QA = 'Question Answering',
  SUMMARIZE = 'Summarize Text',
  SENTIMENT = 'Analyze Sentiment',
  LANDMARK = 'Identify Landmark',
  CAPTION = 'Caption Image',
  ITINERARY = 'Plan Itinerary',
}

export const FeatureInfo: Record<FeatureMode, { placeholder: string; requiresImage: boolean; requiresText: boolean; }> = {
  [FeatureMode.QA]: { 
    placeholder: "Ask about hotels, flights, attractions...",
    requiresImage: false,
    requiresText: true,
  },
  [FeatureMode.SUMMARIZE]: {
    placeholder: "Paste a travel guide or review to summarize...",
    requiresImage: false,
    requiresText: true,
  },
  [FeatureMode.SENTIMENT]: {
    placeholder: "Paste a review to analyze its sentiment...",
    requiresImage: false,
    requiresText: true,
  },
  [FeatureMode.LANDMARK]: {
    placeholder: "Upload an image to identify a landmark...",
    requiresImage: true,
    requiresText: false,
  },
  [FeatureMode.CAPTION]: {
    placeholder: "Upload an image to get a travel caption...",
    requiresImage: true,
    requiresText: false,
  },
  [FeatureMode.ITINERARY]: {
    placeholder: "Use the form to plan your trip.", // This won't be visible but is good for consistency
    requiresImage: false,
    requiresText: false, // The main text input is replaced by a form
  },
};