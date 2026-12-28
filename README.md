# BriefReady

Paste a client's message about a website. BriefReady shows what is confirmed, what is unclear and what is missing, and writes the questions to send back. No sign-in. Nothing is sent until you press send in your own email or WhatsApp.

## The No-Guess Rule

No quote, no Confirmed. The AI only reads. Code in `lib/checks.js` then checks that every quote is really in the message, that no date, number or name was added, and that the sentence does not say "not". Code, not the AI, decides what is missing. The one exception is an answer you type yourself, which is marked "Added by you".

## Run it

Needs Node 22 or newer and a [Vercel AI Gateway](https://vercel.com/docs/ai-gateway) key.

```bash
npm install
cp .env.example .env.local   # then put your key in AI_GATEWAY_API_KEY
npm run dev
npm test
```

On Vercel, add the same `AI_GATEWAY_API_KEY` in the project settings.

## Where your data is

Briefs are saved only in your browser. There is no database. The message goes to an AI service once to be read, and our server keeps no copy and does not log it.

## Not included yet

- Sending straight from Gmail (plan, Step 11)
- Contradiction Finder, Reply Update and Global Client Translator (plan, Round 3)
