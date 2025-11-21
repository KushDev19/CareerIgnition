import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { generateJobMatch } from "@/lib/llm/ollama-client";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, jobId } = body;

    if (!userId || !jobId) {
      return NextResponse.json(
        { error: "Missing userId or jobId" },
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

    // Parse skills from profile
    const skills = JSON.parse(profile.skills || "[]");

    // Generate match using Ollama
    const matchResult = await generateJobMatch(
      profile.resumeText,
      job.description,
      skills
    );

    // Store match in database
    const jobMatch = await prisma.jobMatch.upsert({
      where: {
        userId_jobId: {
          userId,
          jobId,
        },
      },
      update: {
        score: matchResult.score,
        reasoning: matchResult.reasoning,
        matchedSkills: JSON.stringify(matchResult.matchedSkills),
      },
      create: {
        userId,
        jobId,
        score: matchResult.score,
        reasoning: matchResult.reasoning,
        matchedSkills: JSON.stringify(matchResult.matchedSkills),
      },
    });

    return NextResponse.json({ jobMatch, matchResult });
  } catch (error) {
    console.error("Error generating job match:", error);
    return NextResponse.json(
      { error: "Failed to generate job match" },
      { status: 500 }
    );
  }
}
