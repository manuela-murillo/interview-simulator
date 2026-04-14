import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAnthropicClient, MODEL } from "@/lib/anthropic";
import {
  buildQuestionSystemPrompt,
  buildQuestionUserPrompt,
} from "@/lib/prompts";

const RequestSchema = z.object({
  profile: z.object({
    name: z.string(),
    industry: z.string(),
    currentRole: z.string(),
    yearsExperience: z.number(),
    targetRole: z.string(),
    careerGoals: z.string(),
    skills: z.string(),
    updatedAt: z.string(),
  }),
  questionType: z.enum(["behavioral", "case", "situational"]),
  difficulty: z.enum(["easy", "medium", "hard"]),
  jobDescription: z.string().optional(),
});

const ResponseSchema = z.object({
  question: z.string().min(10),
  choices: z.tuple([z.string(), z.string(), z.string(), z.string()]),
});

function extractJSON(text: string): string {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("No JSON object found in response");
  return text.slice(start, end + 1);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = RequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request: " + parsed.error.issues.map((i) => i.message).join(", ") },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const client = getAnthropicClient();

    const message = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: [
        {
          type: "text",
          text: buildQuestionSystemPrompt(),
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: [
        {
          role: "user",
          content: buildQuestionUserPrompt(data),
        },
      ],
    });

    const rawText = message.content
      .filter((block) => block.type === "text")
      .map((block) => (block as { type: "text"; text: string }).text)
      .join("");

    const jsonStr = extractJSON(rawText);
    const jsonParsed = JSON.parse(jsonStr);
    const validated = ResponseSchema.safeParse(jsonParsed);

    if (!validated.success) {
      console.error("AI response failed validation:", validated.error);
      return NextResponse.json(
        { error: "Could not generate a valid question. Please try again." },
        { status: 422 }
      );
    }

    return NextResponse.json({
      ...validated.data,
      questionType: data.questionType,
      difficulty: data.difficulty,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("generate-question error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
