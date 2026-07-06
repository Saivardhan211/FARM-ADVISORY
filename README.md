# 🌾 Farm Advisory — AI Kisan Mitra

A multilingual AI farming assistant for Indian farmers built with Next.js 14.

## Features
- 🤖 **AI Chat** — Ask farming questions in Telugu, Hindi, Kannada, Tamil, English
- 🔬 **Crop Disease Detector** — Upload a crop image for AI-powered disease diagnosis
- 🌤️ **Weather Widget** — Live weather data
- 💰 **Mandi Prices** — Market price tracker
- 🏛️ **Government Schemes** — PM Kisan & more

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Create a `.env.local` file in the root:
```
ANTHROPIC_API_KEY=your_anthropic_api_key_here
OPENWEATHER_API_KEY=your_openweather_api_key_here  # optional
```

Get your Anthropic API key at: https://console.anthropic.com

### 3. Run the dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack
- **Next.js 14** (App Router)
- **Anthropic Claude** (claude-haiku-4-5 — chat + vision)
- **Framer Motion** — animations
- **Tailwind CSS** — styling
