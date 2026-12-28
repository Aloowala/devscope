import { readMessage } from "@/lib/ai/read";
import { checkReading } from "@/lib/checks";
import { lengthError, READ_ERROR } from "@/lib/limits";
import { splitMessage } from "@/lib/split";

export const maxDuration = 60;

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.text !== "string") return Response.json({ error: "Send the message as text." }, { status: 400 });

  const { text } = body;
  const error = lengthError(text);
  if (error) return Response.json({ error }, { status: 400 });

  const sentences = splitMessage(text);
  try {
    const reading = await readMessage(sentences, { abortSignal: request.signal });
    return Response.json(checkReading(sentences, text, reading));
  } catch (e) {
    // Only the kind of error. The error itself can hold the client's text.
    console.error("analyze failed:", e?.name, e?.statusCode ?? "");
    return Response.json({ error: READ_ERROR }, { status: 502 });
  }
}
