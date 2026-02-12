import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface ChatRequest {
  messages: ChatMessage[];
  stream?: boolean;
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const COHERE_API_KEY = Deno.env.get("COHERE_API_KEY");

    if (!COHERE_API_KEY) {
      console.error("COHERE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "Cohere API key not configured" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { messages, stream = false }: ChatRequest = await req.json();

    if (!messages || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "Messages array is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Build chat history for Cohere
    const chatHistory = messages.slice(0, -1).map((msg) => ({
      role: msg.role === "assistant" ? "CHATBOT" : "USER",
      message: msg.content,
    }));

    const lastMessage = messages[messages.length - 1];

    // System preamble for the library assistant
    const preamble = `You are Libraria AI, an intelligent library assistant. You help users:
- Find and discover books by genre, author, theme, or mood
- Get book summaries and insights
- Receive personalized reading recommendations
- Assist with creative writing (ideas, grammar, plot structure)
- Answer questions about authors and literary topics

Be friendly, knowledgeable, and enthusiastic about books. Format responses with markdown for better readability. Use emojis sparingly to add warmth. Keep responses concise but helpful.`;

    console.log("Calling Cohere API with message:", lastMessage.content);

    const cohereResponse = await fetch("https://api.cohere.ai/v1/chat", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${COHERE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "command-r-08-2024",
        message: lastMessage.content,
        chat_history: chatHistory,
        preamble: preamble,
        temperature: 0.7,
      }),
    });

    if (!cohereResponse.ok) {
      const errorText = await cohereResponse.text();
      console.error("Cohere API error:", cohereResponse.status, errorText);
      return new Response(
        JSON.stringify({
          error: `Cohere API error: ${cohereResponse.status}`,
          details: errorText,
        }),
        {
          status: cohereResponse.status,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const data = await cohereResponse.json();
    console.log("Cohere response received successfully");

    return new Response(
      JSON.stringify({
        content: data.text,
        finish_reason: data.finish_reason,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in cohere-chat function:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
