import { GoogleGenAI, Type } from "@google/genai";
import { IncidentData } from "../types";

export const analyzeTranscriptWithGemini = async (
  transcript: string
): Promise<IncidentData> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("Gemini API Key is missing from environment variables (process.env.API_KEY)");

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are the RedisVL Agent for Autobridge. Analyze the following incident meeting transcript.
    
    Task:
    1. Summarize the incident.
    2. Determine the Root Cause Analysis (RCA).
    3. Extract any Personally Identifiable Information (PII) such as names or emails.
    4. Extract any Blockchain Wallet addresses.
    5. Assign a severity (SEV-1, SEV-2, SEV-3).
    6. Calculate a risk score (0-100) based on financial impact mentions or data leaks.

    Transcript:
    "${transcript}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            severity: { type: Type.STRING, enum: ["SEV-1", "SEV-2", "SEV-3"] },
            summary: { type: Type.STRING },
            rootCause: { type: Type.STRING },
            detectedPII: { type: Type.ARRAY, items: { type: Type.STRING } },
            detectedWallets: { type: Type.ARRAY, items: { type: Type.STRING } },
            riskScore: { type: Type.NUMBER },
          },
          required: ["title", "severity", "summary", "rootCause", "detectedPII", "detectedWallets", "riskScore"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as IncidentData;
    }
    throw new Error("No response from Gemini");
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback for demo stability if API fails
    return {
      title: "Incident Analysis Failed",
      severity: "SEV-2",
      summary: "Could not generate summary from Gemini.",
      rootCause: "API Connectivity Issue",
      detectedPII: [],
      detectedWallets: [],
      riskScore: 0
    };
  }
};

export const generateMockTranscript = async (): Promise<string> => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) return "API Key missing for generation.";
    
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Generate a realistic, short (100 words) transcript of a DevOps engineering team discussing a critical database outage involving a crypto exchange. Include fake names, emails, and a fake Ethereum wallet address.",
    });
    return response.text || "Error generating transcript.";
}