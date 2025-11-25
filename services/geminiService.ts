import { GoogleGenAI } from "@google/genai";
import { User } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

export const suggestStatus = async (inputText: string): Promise<{ message: string; emoji: string }> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `You are a helpful assistant for a workplace team dashboard. 
      The user will provide a rough description of what they are doing. 
      You must return a JSON object with a concise professional "message" (max 5 words) and a relevant "emoji".
      
      User Input: "${inputText}"
      `,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) return { message: inputText, emoji: '💬' };
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini suggestStatus error:", error);
    return { message: inputText, emoji: '🤖' };
  }
};

export const generateTeamSummary = async (users: User[]): Promise<string> => {
  try {
    const userContext = users.map(u => 
      `${u.name} is ${u.status.type} (${u.status.message})`
    ).join('\n');

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Analyze the following team statuses and provide a brief, natural language summary (max 2 sentences) of the team's current availability and focus.
      
      Team Data:
      ${userContext}
      `,
    });

    return response.text || "Unable to generate summary.";
  } catch (error) {
    console.error("Gemini generateTeamSummary error:", error);
    return "Team summary currently unavailable.";
  }
};