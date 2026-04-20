import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"
import { zodResponseFormat } from "openai/helpers/zod"
import { GenerateRequest, BoardReview } from "@/lib/schema"
import { SYSTEM_PROMPT, buildUserMessage } from "@/lib/prompts"

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 })
  }

  const parsed = GenerateRequest.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 })
  }

  const messages = [
    { role: "system" as const, content: SYSTEM_PROMPT },
    { role: "user" as const, content: buildUserMessage(parsed.data) },
  ]

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const completion = await openai.chat.completions.parse(
        {
          model: "gpt-5.4-mini",
          temperature: 0.7,
          messages,
          response_format: zodResponseFormat(BoardReview, "board_review"),
        },
        { timeout: 25000 },
      )

      const message = completion.choices[0]?.message
      if (!message) continue
      if (message.refusal) continue
      if (!message.parsed) continue

      return NextResponse.json({ data: message.parsed })
    } catch (err) {
      if (err instanceof OpenAI.APIConnectionTimeoutError) {
        return NextResponse.json({ error: "timeout" }, { status: 504 })
      }
      // fall through to next attempt; break out after loop exhausts
    }
  }

  return NextResponse.json({ error: "generation_failed" }, { status: 502 })
}
