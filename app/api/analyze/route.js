import { readMessage } from "@/lib/ai/read";
import { checkReading } from "@/lib/checks";
import { lengthError } from "@/lib/limits";
import { hidePrivate } from "@/lib/private";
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
    const { hidden, restore } = hidePrivate(sentences);
    const reading = restore(await readMessage(hidden, { abortSignal: request.signal }));
    return Response.json(checkReading(sentences, text, reading));
  } catch (e) {
    // Only the kind of each AI's error. The error itself can hold the client's text.
    console.error("analyze failed:", (e?.errors ?? [e]).map((x) => `${x?.name} ${(x?.lastError ?? x)?.statusCode ?? ""}`).join(", "));
    // No AI: the standard reader alone still gives a brief, with nothing Confirmed.
    const nothing = { title: "", tags: [], findings: [], deliverables: [] };
    return Response.json({ ...checkReading(sentences, text, nothing), basic: true });
  }
}
