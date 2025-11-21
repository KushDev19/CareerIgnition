import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { generateCoverLetter, tailorResume } from "@/lib/llm/groq-client";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, jobId, type } = body;

    if (!userId || !jobId || !type) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Get user profile
    const profile = await prisma.profile.findUnique({
      where: { userId },
    });

    if (!profile || !profile.resumeText) {
      return NextResponse.json(
        { error: "User profile or resume not found" },
        { status: 404 }
      );
    }

    // Get job
    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    let result: string;

    if (type === "cover-letter") {
      result = await generateCoverLetter(
        profile.resumeText,
        job.description,
        job.title,
        job.company
      );
    } else if (type === "tailored-resume") {
      result = await tailorResume(profile.resumeText, job.description);
    } else {
      return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    return NextResponse.json({ result, type });
  } catch (error) {
    console.error("Error generating content:", error);
    return NextResponse.json(
      { error: "Failed to generate content" },
      { status: 500 }
    );
  }
}
