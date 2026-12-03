import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

export const chatSession = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }).startChat({
  generationConfig: {
    temperature: 0.7,
    maxOutputTokens: 1024,
  },
  history: [], // optional, keeps chat context
});




