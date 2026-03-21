import { NextResponse } from "next/server";

export async function POST(req: Request) {
  console.log("GROQ KEY:", process.env.GROQ_API_KEY);
  try {
    const { code, language } = await req.json();

    if (!code) {
      return NextResponse.json({ error: "Code is required" }, { status: 400 });
    }

    const GROQ_API_KEY = process.env.GROQ_API_KEY;
    const isMockKey = !GROQ_API_KEY || GROQ_API_KEY === "your_groq_api_key" || GROQ_API_KEY === "mock-groq-key";

    if (isMockKey) {
      // If code doesn't look exactly like the default we provided, we shouldn't return a false mockup.
      if (!code.includes("calculateFactorial(n)")) {
        return NextResponse.json({
          error: "To analyze your own code, please provide a real GROQ_API_KEY in the .env.local file. The current mock key only supports the default factorial example."
        }, { status: 400 });
      }

      // Provide mock data so the UI can be previewed without an API key
      return NextResponse.json({
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        cyclomaticIndex: 2,
        bottlenecks: ["Recursive call could cause stack overflow for large n O(n) space.", "Consider an iterative approach for O(1) space."],
        optimizedCode: `// Optimized iterative approach
function calculateFactorial(n) {
  if (n < 0) return undefined;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}`
      });
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile", // Versatile, smart Llama 3.3 model on Groq
        messages: [
          {
            role: "system",
            content:
              "Act as a Senior Software Architect. When provided with a code snippet, return a JSON object with keys: timeComplexity, spaceComplexity, cyclomaticIndex, bottlenecks (array of strings), and optimizedCode. Do not provide conversational text, only the structured JSON.",
          },
          {
            role: "user",
            content: `Analyze the following ${language} code:\n\n${code}`,
          },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("Groq API error:", err);
      return NextResponse.json({ error: "Failed to fetch from Groq API" }, { status: 500 });
    }

    const data = await response.json();
    const resultContent = data.choices[0].message.content;
    const parsedResult = JSON.parse(resultContent);

    return NextResponse.json(parsedResult);
  } catch (error) {
    console.error("API route error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
