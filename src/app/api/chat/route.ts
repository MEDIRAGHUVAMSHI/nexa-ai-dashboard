
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { message, dashboardData } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "A valid message is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing in .env.local" },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are NexaAI, an intelligent business dashboard assistant.

Use the dashboard information below to answer the user's questions.

DASHBOARD DATA:
${JSON.stringify(
  dashboardData ?? "No dashboard data was provided.",
  null,
  2
)}

USER QUESTION:
${message}

Instructions:
- Answer clearly and professionally.
- Use actual dashboard figures whenever relevant.
- Calculate answers from the supplied data when possible.
- Never invent business statistics.
- If dashboard data is missing, explain that clearly.
- Answer general greetings normally.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    return NextResponse.json({
      reply: response.text ?? "No response received.",
    });

  } catch (error) {
    console.error("GEMINI ERROR:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to generate a response.",
      },
      { status: 500 }
    );
  }
}
