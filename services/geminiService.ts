
import { GoogleGenAI } from "@google/genai";
import { FeatureMode } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = ai.models;

const getPromptForMode = (text: string, mode: FeatureMode): string => {
  switch (mode) {
    case FeatureMode.QA:
      return `You are an expert travel assistant. Answer the following user query about travel. Provide concise, helpful, and accurate information. If the query is not travel-related, politely decline to answer. User Query: "${text}"`;
    case FeatureMode.SUMMARIZE:
      return `You are an expert travel assistant. Summarize the following text, extracting the key points relevant to a traveler. The text could be a travel guide, article, or a set of reviews. The summary should be easy to read and digest. Text to Summarize: "${text}"`;
    case FeatureMode.SENTIMENT:
      return `You are an expert travel assistant. Analyze the sentiment of the following travel review. Your response must be a single word: 'Positive', 'Negative', or 'Neutral', followed by a brief, one-sentence explanation. Review: "${text}"`;
    case FeatureMode.LANDMARK:
      return `You are an expert landmark identifier. Analyze the provided image and identify the landmark. If it's a known landmark, provide its name, city, country, and a fascinating one-paragraph summary of its history or significance. If it's not a recognizable landmark, state that you cannot identify it. Use the user's text as additional context if provided: "${text || 'No additional context.'}"`;
    case FeatureMode.CAPTION:
      return `You are a witty and creative social media expert specializing in travel. Write an engaging and descriptive caption for the provided travel photo. Include 3-5 relevant hashtags. Use the user's text to inspire the caption if provided: "${text || 'No additional context.'}"`;
    case FeatureMode.ITINERARY:
        return `You are an expert travel planner. Create a detailed, day-by-day travel itinerary based on the following user requirements.
        For each day, suggest specific activities, attractions, or experiences with estimated timings (e.g., "9:00 AM - 11:00 AM").
        Include suggestions for meals (breakfast, lunch, dinner) with a variety of options (e.g., "local cafe," "well-rated restaurant").
        Provide potential booking links for major attractions, tours, flights, and accommodations. Use placeholder URLs like 'https://example.com/booking' if you cannot generate real ones.
        Format the entire response in Markdown, using headings for each day and bullet points for activities.
        Make the itinerary logical, engaging, and tailored to the user's budget and interests.

        User Requirements:
        ${text}
        `;
    default:
      return text;
  }
};

export const generateResponse = async (
  prompt: string,
  image: { data: string; mimeType: string; } | undefined,
  mode: FeatureMode
): Promise<string> => {
  const fullPrompt = getPromptForMode(prompt, mode);
  const modelName = 'gemini-2.5-pro';
  
  try {
    if (image) {
      const imagePart = {
        inlineData: {
          data: image.data,
          mimeType: image.mimeType,
        },
      };
      const textPart = { text: fullPrompt };
      const response = await model.generateContent({
        model: modelName,
        contents: { parts: [textPart, imagePart] }
      });
      return response.text;
    } else {
      const response = await model.generateContent({
        model: modelName,
        contents: fullPrompt
      });
      return response.text;
    }
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to generate response from Gemini.");
  }
};