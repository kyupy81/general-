
import { GoogleGenAI } from "@google/genai";

// Correctly initialize with API key from environment variable
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRealEstateAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Tu es un expert immobilier spécialisé dans la commune de Maluku à Kinshasa, RDC. 
                 Réponds à la question suivante de manière professionnelle et encourageante: ${query}`,
      config: {
        systemInstruction: "Réponds toujours en français. Sois précis sur les zones comme Menkao, Dumi ou Maluku Cité. Mentionne les avantages du Mobile Money pour la diaspora.",
      }
    });
    // Use .text property directly
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Désolé, je ne peux pas répondre pour le moment. Veuillez réessayer plus tard.";
  }
};

export const searchMalukuInfo = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Infos sur Maluku, Kinshasa: ${query}`,
      config: {
        // Use googleSearch tool for grounding
        tools: [{ googleSearch: {} }]
      }
    });
    
    // Use .text property directly
    const text = response.text;
    // Extracting website URLs from grounding chunks
    const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || 'Lien utile',
      uri: chunk.web?.uri || '#'
    })) || [];
    
    return { text, grounding };
  } catch (error) {
    console.error("Search Error:", error);
    return { text: "Impossible de récupérer les informations de recherche.", grounding: [] };
  }
};
