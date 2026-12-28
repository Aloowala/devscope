# BriefReady

Paste a client's message about a website. BriefReady shows what is confirmed, what is unclear and what is missing, and writes the questions to send back. No sign-in. Nothing is sent until you press send in your own email or WhatsApp.

## The No-Guess Rule

No quote, no Confirmed. The AI only reads. Code in `lib/checks.js` then checks that every quote is really in the message, that no date, number or name was added, and that the sentence does not say "not". Code, not the AI, decides what is missing. The one exception is an answer you type yourself, which is marked "Added by you".

## Run it

Needs Node 22 or newer and a [Google AI Studio](https://aistudio.google.com) key, an [xKiro](https://docs.xkiro.com) key, or both.

```bash
npm install
cp .env.example .env.local   # then put your keys in this file
npm run dev
npm test
```

On Vercel, add `GOOGLE_API_KEY` and `XKIRO_API_KEY` in the project settings. Never write a key in this file.

## How a message is read

1. Emails and phone numbers are hidden.
2. Google Gemini (`gemini-3.1-flash-lite`) reads it. If it fails or takes over 15 seconds, Qwen (`qwen3.8-max`, through xKiro) reads it.
3. The standard reader (`lib/signals.js`, plain word lists, no AI) looks for all 12 details. What the AI missed is shown as Unclear, never Confirmed.
4. If no AI answers, the user gets a "Basic reading" from step 3 alone, with a button to try again.

## AI test results (28 December 2026)

Each check is one detail with the right state, on messages like the ones in `docs/PLAN.md`. These numbers are for the AI alone, before the standard reader. Free plans.

| Model | Right | Usual time | Notes |
|---|---|---|---|
| `gemini-3.1-flash-lite` (first) | 145 of 150 | 1 to 5 seconds | Sometimes misses the audience. The standard reader catches it |
| `qwen3.8-max` (second) | 90 of 91 | 4 to 10 seconds | Free plan reads only 2 messages at a time |
| `gemini-3.5-flash-lite` | 120 of 129 | 1 to 8 seconds | Google refused some requests: too many |
| `gemini-3.6-flash` | 18 of 19 | 14 seconds | Too slow |
| Other Gemini models tried | - | - | Busy, too slow, or not free with this key |

## Where your data is

Briefs are saved only in your browser. There is no database. The message goes to an AI service (Google, or xKiro and the company behind its model) with emails and phone numbers hidden. On Google's free plan, Google may use the text to improve its products. The paid plan does not. Our server keeps no copy and does not log it.

## Not included yet

- Sending straight from Gmail (plan, Step 11)
- Contradiction Finder, Reply Update and Global Client Translator (plan, Round 3)
