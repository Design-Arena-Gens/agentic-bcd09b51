import OpenAI from 'openai';

const systemPrompt = `You are a concise and helpful voice assistant. Keep responses short (1-2 sentences), polite, and clear. Avoid long monologues.`;

export async function generateReplyFromTranscript(transcript: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return 'Sorry, my AI brain is not configured. Please set OPENAI_API_KEY.';
  }

  const client = new OpenAI({ apiKey });

  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0.4,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: transcript }
    ]
  });

  const content = completion.choices[0]?.message?.content?.trim();
  if (!content) return 'I am sorry, I could not generate a response.';
  return content;
}
