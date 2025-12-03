import { GoogleGenAI, Type } from "@google/genai";
import { GlandType, GlandData, GlandResponseSchema } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchGlandDetails = async (gland: GlandType): Promise<GlandData> => {
  const prompt = `
    Provide a comprehensive educational summary of the ${gland} in the human endocrine system.
    Focus on:
    1. A brief physiological overview and anatomical location.
    2. Key hormones produced, their targets, and main functions.
    3. The regulation mechanism (specifically negative feedback loops).
    4. Common pathological conditions (diseases), distinguishing between hyper-function and hypo-function where applicable.
    
    Ensure the content is medically accurate but accessible for a student.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: GlandResponseSchema,
        systemInstruction: "You are an expert endocrinologist and medical educator.",
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as GlandData;
    } else {
      throw new Error("Empty response from Gemini");
    }
  } catch (error) {
    console.error("Error fetching gland details:", error);
    throw error;
  }
};

export const chatWithAssistant = async (
  currentGland: GlandType,
  history: { role: "user" | "model"; parts: { text: string }[] }[],
  message: string
) => {
  try {
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      history: history,
      config: {
        systemInstruction: `You are a helpful medical tutor specializing in the endocrine system. The user is currently studying the ${currentGland}. Keep answers concise, accurate, and encouraging. Use simple analogies where possible.`,
      },
    });

    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Chat error:", error);
    return "I'm having trouble connecting to the knowledge base right now. Please try again.";
  }
};