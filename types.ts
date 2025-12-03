import { Type } from "@google/genai";

export enum GlandType {
  HYPOTHALAMUS = 'Hypothalamus',
  PITUITARY = 'Pituitary Gland',
  THYROID = 'Thyroid Gland',
  PARATHYROID = 'Parathyroid',
  ADRENAL = 'Adrenal Glands',
  PANCREAS = 'Pancreas',
  PINEAL = 'Pineal Gland',
  GONADS = 'Gonads (Ovaries/Testes)'
}

export enum ViewMode {
  PHYSIOLOGY = 'Physiology (Normal)',
  PATHOLOGY = 'Pathology (Disease)'
}

export interface Hormone {
  name: string;
  target: string;
  function: string;
}

export interface Disease {
  name: string;
  type: 'Hyperfunction' | 'Hypofunction' | 'Other';
  symptoms: string[];
  mechanism: string;
}

export interface GlandData {
  overview: string;
  location: string;
  hormones: Hormone[];
  regulationLoop?: string; // Description of feedback loop
  diseases?: Disease[];
}

// Schema for Gemini JSON response
export const GlandResponseSchema = {
  type: Type.OBJECT,
  properties: {
    overview: { type: Type.STRING },
    location: { type: Type.STRING },
    hormones: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          target: { type: Type.STRING },
          function: { type: Type.STRING },
        },
      },
    },
    regulationLoop: { type: Type.STRING, description: "A simple explanation of the negative feedback loop controlling this gland." },
    diseases: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          type: { type: Type.STRING, enum: ["Hyperfunction", "Hypofunction", "Other"] },
          symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
          mechanism: { type: Type.STRING },
        },
      },
    },
  },
  required: ["overview", "location", "hormones"],
};