import { NextResponse } from "next/server";
import { answerWithCivicAi } from "@/lib/ai";
import type { AiMessage, LanguageCode } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      messages?: AiMessage[];
      language?: LanguageCode;
    };

    if (!body.messages?.length) {
      return NextResponse.json({ error: "At least one message is required." }, { status: 400 });
    }

    const result = await answerWithCivicAi({
      messages: body.messages.slice(-8),
      language: body.language ?? "en"
    });

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Could not process the AI request." }, { status: 500 });
  }
}
