import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export interface GroqChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface GroqChatOptions {
  model?: string;
  messages: GroqChatMessage[];
  temperature?: number;
  maxTokens?: number;
}

export async function chat(options: GroqChatOptions): Promise<string> {
  const {
    model = "llama-3.3-70b-versatile",
    messages,
    temperature = 0.7,
    maxTokens = 2048,
  } = options;

  try {
    const completion = await groq.chat.completions.create({
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
    });

    return completion.choices[0]?.message?.content || "";
  } catch (error) {
    console.error("Groq chat error:", error);
    throw new Error("Failed to chat with Groq");
  }
}

export async function generateCoverLetter(
  resumeText: string,
  jobDescription: string,
  jobTitle: string,
  company: string
): Promise<string> {
  const messages: GroqChatMessage[] = [
    {
      role: "system",
      content:
        "You are an expert career coach and professional writer. Generate compelling, personalized cover letters that highlight relevant experience and skills.",
    },
    {
      role: "user",
      content: `Generate a professional cover letter for the following job application:

Job Title: ${jobTitle}
Company: ${company}

Job Description:
${jobDescription}

Candidate's Resume:
${resumeText}

Create a tailored cover letter that:
1. Highlights relevant skills and experience from the resume
2. Demonstrates enthusiasm for the specific role and company
3. Is concise (3-4 paragraphs)
4. Uses a professional but engaging tone
5. Does NOT include placeholder information like [Your Name] or [Date]

Return ONLY the cover letter text, no additional formatting or metadata.`,
    },
  ];

  return await chat({
    model: "llama-3.3-70b-versatile",
    messages,
    temperature: 0.8,
    maxTokens: 1024,
  });
}

export async function tailorResume(
  resumeText: string,
  jobDescription: string
): Promise<string> {
  const messages: GroqChatMessage[] = [
    {
      role: "system",
      content:
        "You are an expert resume writer. Tailor resumes to specific job descriptions by emphasizing relevant skills and experience without fabricating information.",
    },
    {
      role: "user",
      content: `Tailor the following resume for this job description:

Job Description:
${jobDescription}

Original Resume:
${resumeText}

Provide suggestions to:
1. Reorder sections to highlight relevant experience
2. Emphasize matching skills and keywords
3. Adjust bullet points to align with job requirements
4. Keep all information truthful and accurate

Return the tailored resume content.`,
    },
  ];

  return await chat({
    model: "llama-3.3-70b-versatile",
    messages,
    temperature: 0.6,
    maxTokens: 2048,
  });
}

export async function extractSkillsFromResume(resumeText: string): Promise<string[]> {
  const messages: GroqChatMessage[] = [
    {
      role: "system",
      content:
        "You are a skill extraction expert. Extract technical and professional skills from resumes.",
    },
    {
      role: "user",
      content: `Extract all technical and professional skills from this resume:

${resumeText}

Return ONLY a JSON array of skills (e.g., ["JavaScript", "React", "Python"]).
No additional text or explanation.`,
    },
  ];

  const response = await chat({
    model: "llama-3.3-70b-versatile",
    messages,
    temperature: 0.3,
    maxTokens: 512,
  });

  try {
    return JSON.parse(response);
  } catch (error) {
    console.error("Failed to parse skills:", error);
    return [];
  }
}

export default groq;
