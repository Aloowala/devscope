import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { extractJsonMiddleware, wrapLanguageModel } from "ai";

// These models do not force the JSON shape, so the reply can come inside a ``` block.
const plainJson = (model) => wrapLanguageModel({ model, middleware: extractJsonMiddleware() });

// The AI services to ask. Only those with a key in the settings are used.
export function readers({ GOOGLE_API_KEY, XKIRO_API_KEY, INFERAFT_API_KEY } = process.env) {
  const list = [];
  if (GOOGLE_API_KEY) {
    const google = createOpenAICompatible({
      name: "google",
      baseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
      apiKey: GOOGLE_API_KEY,
      supportsStructuredOutputs: true,
    });
    list.push({ model: google("gemini-3.1-flash-lite"), reasoning: "low" });
  }
  if (XKIRO_API_KEY) {
    const xkiro = createOpenAICompatible({ name: "xkiro", baseURL: "https://api.xkiro.com/v1", apiKey: XKIRO_API_KEY });
    // With thinking on, a reply can take over 28 seconds.
    list.push({ model: plainJson(xkiro("qwen/qwen3.8-max:free")), reasoning: "none" });
  }
  if (INFERAFT_API_KEY) {
    const inferaft = createOpenAICompatible({ name: "inferaft", baseURL: "https://inferaft.com/v1", apiKey: INFERAFT_API_KEY });
    list.push({ model: plainJson(inferaft("deepseek-v4.1-flash")), reasoning: "none" });
  }
  // With no key above, Vercel AI Gateway is used with AI_GATEWAY_API_KEY.
  return list.length ? list : [{ model: "anthropic/claude-haiku-5.5", reasoning: "low" }];
}
