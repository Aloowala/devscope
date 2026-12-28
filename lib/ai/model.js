import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { extractJsonMiddleware, wrapLanguageModel } from "ai";

// With XKIRO_API_KEY the site uses xKiro. Without it, a plain name goes to Vercel AI Gateway.
// AI_MODEL changes the model without a code change.
export function defaultModel(name = process.env.AI_MODEL) {
  const apiKey = process.env.XKIRO_API_KEY;
  if (!apiKey) return name || "anthropic/claude-haiku-5.5";
  const xkiro = createOpenAICompatible({ name: "xkiro", baseURL: "https://api.xkiro.com/v1", apiKey });
  // xKiro does not force the JSON shape on most models, so the reply can come inside a ``` block.
  return wrapLanguageModel({ model: xkiro(name || "qwen/qwen3.8-max:free"), middleware: extractJsonMiddleware() });
}

// The free xKiro models only know thinking on or off, and with it on a reply can take over 28 seconds.
export const defaultReasoning = () => (process.env.XKIRO_API_KEY ? "none" : "low");
