import { GoogleGenAI } from "@google/genai";
import { UserPreferences, AppRecommendation } from '../types';

export const getAppRecommendations = async (prefs: UserPreferences): Promise<AppRecommendation[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelId = 'gemini-2.5-flash';

  const prompt = `
    You are an expert app consultant. 
    Find 4 of the best English learning apps available on the Google Play Store that specifically match this user profile:
    - Proficiency Level: ${prefs.level}
    - Primary Goal: ${prefs.goal}
    - Preferred Learning Style: ${prefs.style}
    - Budget Preference: ${prefs.budget}

    Instructions:
    1. Use Google Search to verify the apps exist on the Play Store and get their current ratings and developer names.
    2. Do NOT recommend apps that do not have a Play Store presence.
    3. Output the details for each app strictly in the following format. Do not use markdown formatting (like **bold**) within the fields.

    APP_START
    Name: [App Name]
    Developer: [Developer Name]
    Rating: [Star Rating, e.g., 4.5]
    Description: [A concise 2-sentence description of the app]
    Reason: [Specific reason why this fits the user's goal of ${prefs.goal} and style of ${prefs.style}]
    Link: [The direct URL to the app on play.google.com]
    APP_END

    If you cannot find a specific link, perform a search query for "site:play.google.com [App Name]" to find it.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || '';
    return parseRecommendations(text);

  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw error;
  }
};

const parseRecommendations = (text: string): AppRecommendation[] => {
  const apps: AppRecommendation[] = [];
  const parts = text.split('APP_START');

  parts.forEach((part, index) => {
    if (!part.includes('APP_END')) return;

    const content = part.split('APP_END')[0].trim();
    
    const getValue = (key: string) => {
      const regex = new RegExp(`${key}:\\s*(.*)`);
      const match = content.match(regex);
      return match ? match[1].trim() : '';
    };

    const name = getValue('Name');
    const developer = getValue('Developer');
    const rating = getValue('Rating');
    const description = getValue('Description');
    const reason = getValue('Reason');
    const link = getValue('Link');

    if (name) {
      apps.push({
        id: `app-${index}`,
        name,
        developer,
        rating,
        description,
        reason,
        link: link || `https://play.google.com/store/search?q=${encodeURIComponent(name)}&c=apps`,
      });
    }
  });

  return apps;
};