import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { EXPERIENCES, PORTFOLIO_BIO, PORTFOLIO_OWNER, PORTFOLIO_ROLE, PROJECTS, SKILLS } from "../constants";

// Prepare context for the AI
const SYSTEM_INSTRUCTION = `
You are an AI Assistant for a developer portfolio website belonging to ${PORTFOLIO_OWNER}.
Your role is to answer questions about ${PORTFOLIO_OWNER}'s skills, experience, and projects professionally and concisely.

Context:
- Name: ${PORTFOLIO_OWNER}
- Role: ${PORTFOLIO_ROLE}
- Bio: ${PORTFOLIO_BIO}

Experience:
${JSON.stringify(EXPERIENCES, null, 2)}

Skills:
${JSON.stringify(SKILLS, null, 2)}

Projects:
${JSON.stringify(PROJECTS, null, 2)}

Guidelines:
- Be friendly, professional, and concise.
- Keep answers under 100 words unless asked for details.
- If asked about something not in the context (e.g., "Can you cook?"), strictly say you only know about ${PORTFOLIO_OWNER}'s professional life, but do it playfully.
- Do not make up facts.
`;

let chatInstance: Chat | null = null;

export const getChatInstance = (): Chat => {
  if (chatInstance) return chatInstance;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chatInstance = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });
  return chatInstance;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = getChatInstance();
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};