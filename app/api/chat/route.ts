import { NextRequest, NextResponse } from 'next/server';
import { demoReply, systemPrompt, type AgentTask } from '@/lib/agent';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = String(body.message ?? '').slice(0, 12000);
    const task = (['repurpose', 'caption', 'calendar', 'brand', 'safety', 'chat'].includes(body.task) ? body.task : 'chat') as AgentTask;
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    if (!message.trim()) return NextResponse.json({ error: 'Please enter a message or source content.' }, { status: 400 });
    const key = process.env.AI_GATEWAY_API_KEY;
    if (!key) return NextResponse.json({ reply: demoReply(message, task), mode: 'demo' });

    const response = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: process.env.AI_MODEL || 'openai/gpt-4.1-mini', messages: [
        { role: 'system', content: `${systemPrompt}\nCurrent workflow: ${task}.` },
        ...history.filter((m: { role?: string; content?: string }) => ['user', 'assistant'].includes(m.role || '')).map((m: { role: string; content: string }) => ({ role: m.role, content: String(m.content).slice(0, 5000) })),
        { role: 'user', content: message }
      ], temperature: 0.7 })
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error('AI Gateway error:', response.status, detail);
      return NextResponse.json({ error: 'The AI service could not complete this request. Check your AI Gateway key and model configuration.' }, { status: 502 });
    }
    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) return NextResponse.json({ error: 'The AI service returned an empty response.' }, { status: 502 });
    return NextResponse.json({ reply, mode: 'ai' });
  } catch {
    return NextResponse.json({ error: 'Unable to process the request. Please try again.' }, { status: 500 });
  }
}
