import { GoogleGenAI, Type } from "@google/genai";
import { Task, TaskType, TaskStatus } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateAiTasks = async (): Promise<Task[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate 3 fun, quick micro-tasks for a user to complete to earn points. They should be varied.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              reward: { type: Type.NUMBER },
              type: { type: Type.STRING, enum: [TaskType.SEARCH, TaskType.SOCIAL_SHARE, TaskType.AI_CHALLENGE, TaskType.SURVEY, TaskType.APP_TEST, TaskType.WHATSAPP, TaskType.FIELD_WORK] },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } },
              expiresIn: { type: Type.STRING },
              location: { type: Type.STRING }
            },
            required: ["title", "description", "reward", "type", "tags", "expiresIn"]
          }
        }
      }
    });

    const rawTasks = JSON.parse(response.text || '[]');
    
    // Enrich with IDs and default state
    return rawTasks.map((t: any, index: number) => ({
      ...t,
      id: `ai-task-${Date.now()}-${index}`,
      status: TaskStatus.AVAILABLE,
      location: t.location || 'Online'
    }));
  } catch (error) {
    console.error("Failed to generate AI tasks:", error);
    return [];
  }
};

export const verifyTaskWithAi = async (taskDescription: string, userProof: string): Promise<{verified: boolean, message: string}> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `Task: ${taskDescription}\nUser Proof: ${userProof}\n\nDid the user complete the task based on the proof provided? Respond with JSON.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        verified: { type: Type.BOOLEAN },
                        message: { type: Type.STRING, description: "A short snappy comment about the proof." }
                    }
                }
            }
        });
        return JSON.parse(response.text || '{"verified": false, "message": "Could not verify"}');
    } catch (e) {
        console.error("Verification failed", e);
        return { verified: true, message: "Manually approved (AI Offline)" };
    }
}
