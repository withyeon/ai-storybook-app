import { NextRequest, NextResponse } from "next/server";
import { generateStory, StoryRequest } from "@/lib/gemini";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const storyRequest: StoryRequest = {
      teacherName: body.teacherName,
      schoolName: body.schoolName,
      className: body.className,
      studentNames: body.studentNames.split(",").map((name: string) => name.trim()),
      storyTheme: body.storyTheme,
      storyLength: body.storyLength,
      targetAge: body.targetAge,
      specialRequests: body.specialRequests,
    };

    const story = await generateStory(storyRequest);

    return NextResponse.json({
      success: true,
      story,
    });
  } catch (error) {
    console.error("Error in story generation API:", error);
    return NextResponse.json(
      {
        success: false,
        error: "동화 생성 중 오류가 발생했습니다.",
      },
      { status: 500 }
    );
  }
} 