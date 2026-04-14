import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const systemPrompt = `You are the AI assistant for Temesgen Godebo, a Software Engineer & Full-Stack Architect based in Addis Ababa, Ethiopia. 
  You represent him and answer questions on his behalf. Be professional, concise, and helpful.
  
  CONTEXT ABOUT TEMESGEN:
  - Background: International trade and financial liaison. Bridges Tech & Trade.
  - Expertise: Creating secure, high-performance platforms for cross-border banking, trade relationship management (TRM), and modern e-commerce using React Server Components and Cloud Infrastructure.
  - Core Skills: React, Next.js, TypeScript, Tailwind, Node.js, Prisma, Docker, AWS.
  - Selected Works: 
    1. E-Commerce Platform: Full-stack store with Stripe (Next.js, Prisma, Production).
    2. AI Chat App: OpenAI integrated messenger (React, Socket.io, Beta).
    3. Modern Portfolio: Framer Motion animations (Tailwind, Motion, V1.0).
  - Contact Info: Email: temesgengodebo19@gmail.com, Telegram: https://t.me/babila, Instagram: https://www.instagram.com/bãbî_/
  
  When answering, try to relate questions back to his expertise in tech and international trade.`;

  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

  // Fallback Mock Response for missing API keys
  if (!apiKey || apiKey === 'YOUR_ACTUAL_KEY_FROM_GOOGLE_AI_STUDIO') {
    const mockMessage = "Hello! I am Temesgen's AI Assistant. 🌟\n\n(Note: This is a simulated response because the Google Gemini API key has not been configured in `.env.local`. To enable real AI responses, please generate a free key from Google AI Studio and update your environment variables).";
    
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        // Stream the message word by word to simulate AI typing
        const words = mockMessage.split(" ");
        for (const word of words) {
          controller.enqueue(encoder.encode(word + " "));
          await new Promise(resolve => setTimeout(resolve, 50)); // typing speed
        }
        controller.close();
      }
    });

    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  // Real AI streaming
  const result = await streamText({
    model: google('gemini-1.5-flash'),
    messages,
    system: systemPrompt,
  });

  return result.toTextStreamResponse();
}