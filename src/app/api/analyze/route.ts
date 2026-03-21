export async function POST(req: Request) {
  try {
    const { code, language } = await req.json();

    // 🔍 Debug (optional, can remove later)
    console.log("GROQ KEY:", process.env.GROQ_API_KEY);

    if (!process.env.GROQ_API_KEY) {
      return new Response(
        JSON.stringify({ error: "Missing GROQ_API_KEY in environment variables" }),
        { status: 500 }
      );
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content:
              "Act as a Senior Software Architect. Analyze the code and return JSON with keys: timeComplexity, spaceComplexity, cyclomaticIndex, bottlenecks, optimizedCode.",
          },
          {
            role: "user",
            content: `Analyze the following ${language} code:\n\n${code}`,
          },
        ],
        response_format: { type: "json_object" },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq API Error:", data);
      return new Response(
        JSON.stringify({ error: data.error?.message || "Groq API failed" }),
        { status: 500 }
      );
    }

    const result = data.choices?.[0]?.message?.content;

    return new Response(result, {
      headers: { "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Server Error:", error);
    return new Response(
      JSON.stringify({ error: "Internal Server Error" }),
      { status: 500 }
    );
  }
}