import type { NextApiRequest, NextApiResponse } from 'next';

function twiml(content: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<Response>${content}</Response>`;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Initial greet and gather speech
  const message =
    'Hello! You are speaking with an AI assistant. You can say something after the tone.';

  const gather = `
    <Say voice="Polly.Joanna">${message}</Say>
    <Pause length="1"/>
    <Gather input="speech" action="/api/voice/response" method="POST" speechTimeout="auto" speechModel="experimental_conversations">
      <Say voice="Polly.Joanna">Please tell me how I can help you.</Say>
    </Gather>
    <Say voice="Polly.Joanna">I did not receive any speech. Goodbye!</Say>
    <Hangup/>
  `;

  res.setHeader('Content-Type', 'text/xml');
  res.status(200).send(twiml(gather));
}
