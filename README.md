# SahAI Shiksha

**Learn by listening and tapping, not by typing and reading — in your own language, on any phone.**  
*Nirman Lab, Terna Engineering College — Digital Bharat for Inclusive Learning.*

## Key Features
- **Zero-Key Simplicity**: Works out of the box with no external AI API keys or paid subscriptions.
- **Multilingual Voice-First UI (`en-IN`, `hi-IN`, `mr-IN`)**: Instant, zero-reload switching across English, Hindi, and Marathi for interface text, lessons, quizzes, voice commands, and local assistant replies.
- **Age-Based Recommendations & Topic Search**: Personalizes starting lessons based on learner age group (`youth`, `young_adult`, `adult`, `senior`).
- **Trusted Educational Videos**: Embeds verified YouTube educational resources (NPCI UPI Chalega, MyGov myScheme, Spoken English) with thumbnail, source, and direct external links plus offline fallbacks.
- **Local Rule-Based Learning Assistant**: Offline-ready FAQ & curriculum helper in English, Hindi, and Marathi.
- **Offline PWA + IndexedDB**: Downloadable lessons, local quiz/progress persistence, Family Mode profiles, PDF certificates, and Educator/Admin console.

## Local Development
```bash
npm install
npm run dev       # Starts Express API (:4000) + Vite client (:5173)
```

Or run production build:
```bash
npm run build
npm start
```

## Testing & Verification
```bash
npm run typecheck
npm test
```

## Deploy to Vercel (via GitHub `Aarushs-max/sahai-shiksha`)
1. Push this repository to `https://github.com/Aarushs-max/sahai-shiksha` (`.env` is gitignored — never commit secrets).
2. In **Vercel**, click **Add New Project** → import `Aarushs-max/sahai-shiksha`.
3. Vercel automatically detects `vercel.json` (`buildCommand: npm run build:client`, `outputDirectory: dist`, SPA rewrites).
4. Click **Deploy** — no required environment variables are needed!
