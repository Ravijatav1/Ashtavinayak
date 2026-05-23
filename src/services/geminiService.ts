import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateInquiryReply = async (inquiryData: { name: string, service: string, message: string }) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a professional wedding planner at "Bloom Bliss". 
      Generate a polite and enthusiastic email reply to a new inquiry.
      Client Name: ${inquiryData.name}
      Interested in: ${inquiryData.service}
      Client Message: ${inquiryData.message}
      
      Keep it professional yet warm. Mention that we are excited to help them!`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating reply. Please try again.";
  }
};

export const generateWeddingStory = async (portfolioData: { title: string, year: string }) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a professional and romantic "Wedding Story" bio (max 100 words) for a portfolio item.
      Wedding of: ${portfolioData.title}
      Year: ${portfolioData.year}
      
      Focus on the atmosphere, elegance, and the joy of the couple.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating story. Please try again.";
  }
};
