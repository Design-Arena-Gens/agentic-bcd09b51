import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>AI Voice Calling Automation</title>
      </Head>
      <main style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji'
      }}>
        <h1 style={{ fontSize: 36, marginBottom: 12 }}>AI Voice Calling Automation</h1>
        <p style={{ maxWidth: 680, textAlign: 'center', lineHeight: 1.6 }}>
          Import the provided <code>n8n-workflow.json</code> into n8n, set your Twilio credentials,
          and point the call URL to this app's <code>/api/voice</code> endpoint.
          The AI will converse using speech recognition and dynamic responses.
        </p>
        <div style={{ marginTop: 24, fontSize: 14, opacity: 0.7 }}>
          Endpoints:
          <ul>
            <li><code>/api/voice</code> ? Twilio answer webhook (TwiML)</li>
            <li><code>/api/voice/response</code> ? handles speech results and replies</li>
          </ul>
        </div>
      </main>
    </>
  );
}
