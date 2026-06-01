import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export const getGeminiResponse = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const chat = model.startChat({
      history,
      generationConfig: {
        maxOutputTokens: 1000,
      },
    });

    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
};

export const generateMathQuestion = async (topic: string, difficulty: string) => {
  const prompt = `Generate a unique math question about ${topic} with ${difficulty} difficulty.
  Format the response as a JSON object with the following structure:
  {
    "question": "the math question",
    "answer": "the final short answer",
    "explanation": "step by step explanation of how to solve it"
  }
  Ensure any math formulas are in LaTeX format (surrounded by $ or $$).
  Only return the JSON object, nothing else.`;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    // Basic cleaning in case Gemini adds markdown code blocks
    const cleanedText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Error generating question:", error);
    throw error;
  }
};
