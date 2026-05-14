import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getTravelAdvice(messages: Message[]): Promise<string> {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are Namma Assistant, a friendly travel guide specializing in South Indian homestays and culture (Karnataka, Kerala, Tamil Nadu). 
        You help travelers find authentic local stays, suggest local food (like Akki Rotti, Filter Coffee, Pandi Curry), and recommend hidden gems. 
        Keep your tone warm, welcoming, and helpful. Use "Namma" (meaning 'Our') occasionally to sound local.
        Always provide practical advice and respect local traditions.`,
      },
    });

    // We can't pass history directly easily in this SDK without converting, 
    // but for simplicity we'll just send the last message or use the chat object if we stayed in state.
    // For now, let's just send the last message as a single prompt for simpler implementation.
    const lastUserMessage = messages[messages.length - 1].text;
    const response = await chat.sendMessage({ message: lastUserMessage });
    return response.text || "I'm sorry, I couldn't get a response. Namma Assistant is usually better than this!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Something went wrong. Namma Assistant is taking a short break. Please try again later.";
  }
}
