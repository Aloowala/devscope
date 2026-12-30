# DevScope

**Try it: https://briefready-chi-ashen.vercel.app**

Paste a client's message about a website. DevScope shows what is confirmed, what is unclear and what is missing, and writes the questions to send back. No sign-in. You send the questions from your own Gmail, or copy them for WhatsApp. DevScope never sends anything. Earlier name: BriefReady.

## The No-Guess Rule

No quote, no Confirmed. The AI only reads. Code in `lib/checks.js` then checks that every quote is really in the message, that no date, number or name was added, and that the sentence does not say "not". Code, not the AI, decides what is missing. The one exception is an answer you type yourself, which is marked "Added by you".

## How to run it

You need [Node.js](https://nodejs.org) 22 or newer.

**Use your own API key.** This repo holds no keys. One key is enough, and more keys make it faster and safer when one service is busy:

| Name in `.env.local` | Where to get it |
|---|---|
| `GOOGLE_API_KEY` | [Google AI Studio](https://aistudio.google.com) |
| `XKIRO_API_KEY` | [xKiro](https://docs.xkiro.com) |
| `INFERAFT_API_KEY` | [Inferaft](https://inferaft.com) |

1. Download the project (green **Code** button, or `git clone`) and open a terminal in its folder.
2. Install it: `npm install`
3. Make your key file: `cp .env.example .env.local`
4. Open `.env.local` and write your own key after the `=`, for example `GOOGLE_API_KEY=your-own-key`
5. Start it: `npm run dev`, then open http://localhost:3000

Without a key the site still runs, but it gives only a "Basic reading" from plain word lists.

Tests: `npm test`. `.env.local` is ignored by git. Never write a key in any other file.

## Put it online with Vercel

Import the repo on [vercel.com/new](https://vercel.com/new), add your own keys under **Environment Variables**, and press **Deploy**. No other setting is needed.

## How a message is read

1. Emails and phone numbers are hidden.
2. Google Gemini (`gemini-3.1-flash-lite`), Qwen (`qwen3.8-max`, through xKiro) and DeepSeek (`deepseek-v4.1-flash`, through Inferaft) all read it at the same time. The first good answer is used and the others are stopped. After 30 seconds we stop waiting.
3. The standard reader (`lib/signals.js`, plain word lists, no AI) looks for all 12 details. What the AI missed is shown as Unclear, never Confirmed.
4. If no AI answers, the user gets a "Basic reading" from step 3 alone, with a button to try again.

## Kinds of project

`lib/presets.js` holds 7 kinds: Basic, Business website, Online shop, Booking site, Web app, Portfolio and Redesign. We guess the kind from the client's words and you can change it. Each kind adds questions to the 12 details, and some answers bring follow-up questions. The questions come from guides by web agencies, not from statistics. Payment, delivery and reminders are answered from the client's own words when the message says it. The others are not compared with the message, so untick one the client already answered.

## AI test results (28 December 2026)

Each check is one detail with the right state, on messages like the ones in `docs/PLAN.md`. These numbers are for the AI alone, before the standard reader. Free plans.

| Model | Right | Usual time | Notes |
|---|---|---|---|
| `gemini-3.1-flash-lite` (used) | 145 of 150 | 1 to 5 seconds | Sometimes misses the audience. The standard reader catches it |
| `qwen3.8-max` (used) | 90 of 91 | 4 to 10 seconds | Free plan reads only 2 messages at a time |
| `deepseek-v4.1-flash` (used) | 19 of 19 | 7 to 25 seconds | Tested 29 December on 6 messages. The free plan was full for 2 of them. The free offer ends 8 January 2027 |
| `gemini-3.5-flash-lite` | 120 of 129 | 1 to 8 seconds | Google refused some requests: too many |
| `gemini-3.6-flash` | 18 of 19 | 14 seconds | Too slow |
| Other Gemini models tried | - | - | Busy, too slow, or not free with this key |

## Where your data is

Briefs are saved only in your browser. There is no database. Every message goes to all AI services that have a key (Google, xKiro and Inferaft, and the companies behind their models) with emails and phone numbers hidden. On Google's free plan, Google may use the text to improve its products. The paid plan does not. Our server keeps no copy and does not log it.

## Not included yet

- Sending straight from Gmail (plan, Step 11)
- Contradiction Finder, Reply Update and Global Client Translator (plan, Round 3)
