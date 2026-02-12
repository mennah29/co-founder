
import { GoogleGenAI, Type } from "@google/genai";
import { ReadinessResult } from "../types";

export const analyzeLaunchReadiness = async (projectDescription: string): Promise<ReadinessResult> => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY || '';
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this Egyptian startup project description and provide a launch readiness report: "${projectDescription}"`,
    config: {
      systemInstruction: `You are an expert consultant for the Egyptian startup ecosystem. 
      Analyze project readiness based on common local hurdles (funding, tech talent, regulation, market fit).
      Return a valid JSON object.
      The score should be 1-100.
      The status should be a short encouraging phrase like "Promising start" or "Needs foundation".
      The gaps should be a list of what's missing (e.g., 'Tech Partner', 'Pre-seed funding').
      The recommendations should be actionable advice.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          status: { type: Type.STRING },
          gaps: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["score", "status", "gaps", "recommendations"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as ReadinessResult;
};
