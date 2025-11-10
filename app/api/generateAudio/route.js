export async function POST(req) {
  try {
    const { text } = await req.json();

    // Use Google Translate TTS (free & works instantly)
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(
      text
    )}&tl=en&client=tw-ob`;

    const audioRes = await fetch(ttsUrl);
    const audioBuffer = await audioRes.arrayBuffer();

    return new Response(Buffer.from(audioBuffer), {
      headers: {
        "Content-Type": "audio/mpeg",
      },
    });
  } catch (error) {
    console.error("TTS Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
