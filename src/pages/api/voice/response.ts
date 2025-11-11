import type { NextApiRequest, NextApiResponse } from 'next';
import { generateReplyFromTranscript } from '../../../lib/ai';

function twiml(content: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<Response>${content}</Response>`;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const speechResult = (req.body?.SpeechResult || req.body?.speechResult || '').toString();
  const fallback = 'I did not catch that. Could you please repeat in a few words?';

  let replyText = fallback;
  if (speechResult) {
    try {
      replyText = await generateReplyFromTranscript(speechResult);
    } catch (e) {
      replyText = fallback;
    }
  }

  const responseXml = twiml(`
    <Say voice="Polly.Joanna">${replyText}</Say>
    <Gather input="speech" action="/api/voice/response" method="POST" speechTimeout="auto" speechModel="experimental_conversations">
      <Say voice="Polly.Joanna">You can continue.</Say>
    </Gather>
    <Say voice="Polly.Joanna">Goodbye!</Say>
    <Hangup/>
  `);

  res.setHeader('Content-Type', 'text/xml');
  res.status(200).send(responseXml);
}
