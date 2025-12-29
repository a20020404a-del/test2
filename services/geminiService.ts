
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AIAdvice } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getAINailAdvice = async (userInput: string): Promise<AIAdvice> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `ユーザーの要望に合わせて、プロのネイリストとして最適なネイルデザインを提案してください。
要望: ${userInput}

以下のJSON形式で回答してください:
{
  "title": "デザインのタイトル",
  "description": "デザインの詳細な説明",
  "colorPalette": ["#カラーコード1", "#カラーコード2"],
  "tips": ["ケアのアドバイス1", "スタイリングのアドバイス2"]
}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          colorPalette: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          tips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["title", "description", "colorPalette", "tips"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const generateNailConceptImage = async (prompt: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `High-quality, elegant nail art close up photo. Professional salon lighting. Design theme: ${prompt}. Aesthetic, soft focus background, manicured hands.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation failed:", error);
    return null;
  }
};
