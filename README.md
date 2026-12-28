# BriefReady

Paste a client's message about a website. BriefReady shows what is confirmed, what is unclear and what is missing, and writes the questions to send back. No sign-in. Nothing is sent until you press send in your own email or WhatsApp.

## The No-Guess Rule

No quote, no Confirmed. The AI only reads. Code in `lib/checks.js` then checks that every quote is really in the message, that no date, number or name was added, and that the sentence does not say "not". Code, not the AI, decides what is missing. The one exception is an answer you type yourself, which is marked "Added by you".

## Run it

Needs Node 22 or newer and an [xKiro](https://docs.xkiro.com) key.

```bash
npm install
cp .env.example .env.local   # then put your key in XKIRO_API_KEY
npm run dev
npm test
```

On Vercel, add the same `XKIRO_API_KEY` in the project settings. Never write a key in this file.

The AI model is `qwen/qwen3.8-max:free`. Set `AI_MODEL` to use another one. Without an xKiro key the site uses [Vercel AI Gateway](https://vercel.com/docs/ai-gateway) with `AI_GATEWAY_API_KEY`.

## Where your data is

Briefs are saved only in your browser. There is no database. The message goes to an AI service (xKiro, which passes it to the company that runs the model) to be read. Our server keeps no copy and does not log it.

## Not included yet

- Sending straight from Gmail (plan, Step 11)
- Contradiction Finder, Reply Update and Global Client Translator (plan, Round 3)
