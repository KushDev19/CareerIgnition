import { Ollama } from "ollama";

const ollama = new Ollama({
  host: process.env.OLLAMA_BASE_URL || "http://localhost:11434",
});

export interface OllamaGenerateOptions {
  model?: string;
  prompt: string;
  system?: string;
  temperature?: number;
  stream?: boolean;
}

export interface OllamaChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface OllamaChatOptions {
  model?: string;
  messages: OllamaChatMessage[];
  temperature?: number;
  stream?: boolean;
}

export async function generateText(options: OllamaGenerateOptions): Promise<string> {
  const { model = "llama3.2", prompt, system, temperature = 0.7 } = options;

  try {
    const response = await ollama.generate({
      model,
      prompt,
      system,
      options: {
        temperature,
      },
      stream: false,
    });

    return response.response;
  } catch (error) {
    console.error("Ollama generation error:", error);
    throw new Error("Failed to generate text with Ollama");
  }
}

export async function chat(options: OllamaChatOptions): Promise<string> {
  const { model = "llama3.2", messages, temperature = 0.7 } = options;

  try {
    const response = await ollama.chat({
      model,
      messages,
      options: {
        temperature,
      },
      stream: false,
    });

    return response.message.content;
  } catch (error) {
    console.error("Ollama chat error:", error);
    throw new Error("Failed to chat with Ollama");
  }
}

export async function generateJobMatch(
  resumeText: string,
  jobDescription: string,
  skills: string[]
): Promise<{ score: number; reasoning: string; matchedSkills: string[] }> {
  const prompt = `Analyze the following resume and job description to provide a match score.

Resume:
${resumeText}

Job Description:
${jobDescription}

User Skills: ${skills.join(", ")}

Provide a JSON response with:
1. score (0-100): How well the candidate matches the job
2. reasoning: Brief explanation of the match
3. matchedSkills: Array of skills from the user's profile that match the job requirements

Return ONLY valid JSON, no additional text.`;

  const response = await generateText({
    model: "llama3.2",
    prompt,
    temperature: 0.3,
  });

  try {
    const parsed = JSON.parse(response);
    return {
      score: parsed.score || 0,
      reasoning: parsed.reasoning || "No reasoning provided",
      matchedSkills: parsed.matchedSkills || [],
    };
  } catch (error) {
    console.error("Failed to parse Ollama response:", error);
    return {
      score: 0,
      reasoning: "Failed to analyze match",
      matchedSkills: [],
    };
  }
}

export default ollama;
