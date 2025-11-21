import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { extractSkillsFromResume } from "@/lib/llm/groq-client";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "Missing userId" },
        { status: 400 }
      );
    }

    const profile = await prisma.profile.findUnique({
      where: { userId },
      include: {
        user: true,
      },
    });

    if (!profile) {
      return NextResponse.json(
        { error: "Profile not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ profile });
  } catch (error) {
    console.error("Error fetching profile:", error);
    return NextResponse.json(
      { error: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, resumeText, resumeUrl, domains, preferences } = body;

    if (!userId || !resumeText) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Extract skills from resume using Groq
    const skills = await extractSkillsFromResume(resumeText);

    const profile = await prisma.profile.upsert({
      where: { userId },
      update: {
        resumeText,
        resumeUrl,
        skills: JSON.stringify(skills),
        domains: JSON.stringify(domains || []),
        preferences: JSON.stringify(preferences || {}),
      },
      create: {
        userId,
        resumeText,
        resumeUrl,
        skills: JSON.stringify(skills),
        domains: JSON.stringify(domains || []),
        preferences: JSON.stringify(preferences || {}),
      },
    });

    return NextResponse.json({ profile, skills });
  } catch (error) {
    console.error("Error creating/updating profile:", error);
    return NextResponse.json(
      { error: "Failed to create/update profile" },
      { status: 500 }
    );
  }
}
