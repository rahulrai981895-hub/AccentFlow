# AccentFlow

AccentFlow is a mobile-first accent learning web app for practicing American and British pronunciation with lessons, voice recording, AI-style coaching, gamification, and progress tracking.

## Features

- American and British accent lesson paths
- Beginner, intermediate, and advanced lessons
- Browser voice recording and playback
- Web Speech API pronunciation comparison
- AI Accent Coach page with pronunciation, fluency, clarity, rhythm, and word stress analysis
- Personalized feedback, words to practice, and generated practice sentences
- Local user profiles, saved progress, XP, streaks, badges, and leaderboard
- Dashboard with score averages, progress chart, recent activity, and achievements
- Launch pages for About, Help, Privacy Policy, Terms of Use, and Contact

## Run Locally

This is a static web app. You can open `index.html` directly in a browser, or run a local server:

```bash
python3 -m http.server 4190 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:4190/
```

Microphone recording works best on `localhost`, `127.0.0.1`, or HTTPS in a modern browser.

## Tech

- HTML
- CSS
- Vanilla JavaScript
- Web Speech API
- MediaRecorder API
- localStorage

## Notes

AccentFlow currently stores demo accounts, progress, recordings, and coach sessions locally in the browser. The coach engine is modular so OpenAI, Gemini, or Whisper APIs can be connected later.
