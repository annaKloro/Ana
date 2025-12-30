
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { EarthquakeEvent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getLatestEarthquakes = async (): Promise<EarthquakeEvent[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Quais foram os terremotos mais significativos registrados nas últimas 24-48 horas no mundo? Liste pelo menos 3 com título, magnitude, localização e link de referência.",
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              magnitude: { type: Type.NUMBER },
              location: { type: Type.STRING },
              time: { type: Type.STRING },
              url: { type: Type.STRING }
            },
            required: ["title", "magnitude", "location", "time", "url"]
          }
        }
      }
    });

    const jsonStr = response.text?.trim() || "[]";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Error fetching earthquakes:", error);
    return [];
  }
};

export const chatWithSismoAI = async (message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "Você é um especialista em sismologia e geofísica. Explique conceitos de ondas sísmicas, terremotos e placas tectônicas de forma didática e técnica quando necessário. Use português do Brasil.",
    },
  });

  const response = await chat.sendMessage({ message });
  return response.text;
};
