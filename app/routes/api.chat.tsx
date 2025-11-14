import type { ActionFunctionArgs } from "@remix-run/cloudflare";
import { json } from "@remix-run/cloudflare";

export async function action({ request, context }: ActionFunctionArgs) {
  const { cloudflare } = context;
  const env = cloudflare.env as Env;

  const apiKey = env.CLAUDE_API_KEY || env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return json(
      { error: "Claude API key not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json() as { message?: string };
    const { message } = body;

    if (!message) {
      return json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        messages: [
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Claude API error:", error);
      return json(
        { error: "Failed to get response from Claude API" },
        { status: response.status }
      );
    }

    const data = await response.json();
    return json({ response: data });
  } catch (error) {
    console.error("Error processing chat request:", error);
    return json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function loader() {
  return json(
    {
      message: "ChromaFlow Agent API - Use POST to send messages",
      status: "ready",
    },
    { status: 200 }
  );
}
