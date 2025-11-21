import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("query");
    const location = searchParams.get("location");
    const company = searchParams.get("company");

    const jobs = await prisma.job.findMany({
      where: {
        ...(query && {
          OR: [
            { title: { contains: query } },
            { description: { contains: query } },
          ],
        }),
        ...(location && { location: { contains: location } }),
        ...(company && { company: { contains: company } }),
      },
      orderBy: {
        scrapedAt: "desc",
      },
      take: 50,
    });

    return NextResponse.json({ jobs });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return NextResponse.json(
      { error: "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, company, description, url, location, salary, legalStatus } =
      body;

    if (!title || !company || !description || !url) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const job = await prisma.job.create({
      data: {
        title,
        company,
        description,
        url,
        location,
        salary,
        legalStatus,
      },
    });

    return NextResponse.json({ job }, { status: 201 });
  } catch (error) {
    console.error("Error creating job:", error);
    return NextResponse.json(
      { error: "Failed to create job" },
      { status: 500 }
    );
  }
}
