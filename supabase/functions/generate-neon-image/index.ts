import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Simple in-memory rate limiting by IP (resets on function cold start)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_REQUESTS = 10; // Max requests per window
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute window

// Allowed color values (whitelist)
const ALLOWED_COLORS = [
  'green', 'orange', 'red', 'blue', 'pink', 'yellow', 
  'purple', 'cyan', 'white', 'warm white', 'neon', 'bright'
];

function getClientIP(req: Request): string {
  // Try various headers for client IP
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIP = req.headers.get("x-real-ip");
  if (realIP) {
    return realIP;
  }
  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  
  if (!record || now > record.resetTime) {
    // Start new window
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }
  
  if (record.count >= RATE_LIMIT_REQUESTS) {
    const retryAfter = Math.ceil((record.resetTime - now) / 1000);
    return { allowed: false, retryAfter };
  }
  
  record.count++;
  return { allowed: true };
}

function validateNeonText(text: unknown): { valid: boolean; error?: string } {
  if (typeof text !== 'string') {
    return { valid: false, error: "neonText must be a string" };
  }
  if (text.length < 1 || text.length > 100) {
    return { valid: false, error: "neonText must be between 1 and 100 characters" };
  }
  // Basic sanitization - remove potentially problematic characters for prompt injection
  const sanitized = text.replace(/[<>{}[\]\\]/g, '');
  if (sanitized !== text) {
    return { valid: false, error: "neonText contains invalid characters" };
  }
  return { valid: true };
}

function validateColor(color: unknown): { valid: boolean; error?: string } {
  if (typeof color !== 'string') {
    return { valid: false, error: "color must be a string" };
  }
  if (color.length > 50) {
    return { valid: false, error: "color must be less than 50 characters" };
  }
  const normalizedColor = color.toLowerCase().trim();
  const isValidColor = ALLOWED_COLORS.some(c => normalizedColor.includes(c));
  if (!isValidColor) {
    return { valid: false, error: "Invalid color. Allowed colors: green, orange, red, blue, pink, yellow, purple, cyan, white" };
  }
  return { valid: true };
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Rate limiting check
    const clientIP = getClientIP(req);
    const rateCheck = checkRateLimit(clientIP);
    
    if (!rateCheck.allowed) {
      return new Response(
        JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
        { 
          status: 429, 
          headers: { 
            ...corsHeaders, 
            "Content-Type": "application/json",
            "Retry-After": String(rateCheck.retryAfter || 60)
          } 
        }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON body" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!body || typeof body !== 'object') {
      return new Response(
        JSON.stringify({ error: "Request body must be an object" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { neonText, color } = body as { neonText?: unknown; color?: unknown };
    
    // Validate neonText
    const textValidation = validateNeonText(neonText);
    if (!textValidation.valid) {
      return new Response(
        JSON.stringify({ error: textValidation.error }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Validate color
    const colorValidation = validateColor(color);
    if (!colorValidation.valid) {
      return new Response(
        JSON.stringify({ error: colorValidation.error }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const validatedText = (neonText as string).trim();
    const validatedColor = (color as string).trim();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "Service configuration error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const prompt = `Generate a photorealistic image of a neon light sign displaying the text "${validatedText}" in ${validatedColor} color. 
The sign should:
- Have glowing ${validatedColor} neon tubes forming the exact text "${validatedText}"
- Be mounted on a dark brick or concrete wall background
- Show realistic neon tube glow with bloom effect and light reflection
- Have the classic neon tube aesthetic with visible glass tubes
- Include subtle ambient lighting from the neon glow
- Look premium, professional, and suitable for commercial signage
- The text must be clearly legible and centered
- Ultra high resolution, professional photography style`;

    console.log("Generating neon image for text:", validatedText, "color:", validatedColor, "IP:", clientIP);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash-image",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        modalities: ["image", "text"],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Service is busy. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Service temporarily unavailable." }),
          { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      console.error("AI gateway error:", response.status);
      return new Response(
        JSON.stringify({ error: "Failed to generate image" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const imageUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;

    if (!imageUrl) {
      console.error("No image in response");
      return new Response(
        JSON.stringify({ error: "No image generated" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Successfully generated neon image");

    return new Response(
      JSON.stringify({ imageUrl }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error generating neon image:", error instanceof Error ? error.message : "Unknown error");
    return new Response(
      JSON.stringify({ error: "An unexpected error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
