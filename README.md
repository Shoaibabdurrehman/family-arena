# Family Arena

**Abu Dhabi University 6th Annual College of Engineering STEM Programming with AI Competition — Game Day**

Family Arena is a responsive React app for running two-team family mini-game tournaments. Players can capture or upload gameplay images and videos, review AI referee decisions, and follow a live session leaderboard. The interface is available in English and Arabic.

**Live demo:** https://rococo-genie-56a3b2.netlify.app

Built by **Shoaib and team** for **Abu Dhabi University's 6th Annual College of Engineering STEM Programming with AI Competition** (Game Day), held on October 29, 2026. Full team credits will be added as members join the repository.

## Certificate of Participation

Shoaib Rehman received a Certificate of Participation from Abu Dhabi University, College of Engineering for this competition.

[![Certificate of Participation](docs/certificate-of-participation.png)](docs/certificate-of-participation.pdf)

[View the certificate PDF](docs/certificate-of-participation.pdf)

## What it does

- Runs a two-team tournament with editable family and player rosters.
- Includes five timed mini-games with different point values.
- Provides an arena screen with countdowns, webcam still capture, and image/video upload.
- Offers an optional Gemini-powered AI referee that reviews a captured gameplay image and suggests a winner, MVP, confidence level, and explanation.
- Falls back to clearly labelled demo referee results when no Gemini API key is provided.
- Tracks team scores, player points, MVPs, and a match log on a live leaderboard.
- Switches between English and Arabic, remembering the language choice in the browser.

## Games

| Game | Duration | Winner points |
| --- | ---: | ---: |
| Football Possession Battle (mandatory) | 30 s | 4 |
| Pattern Flash | 45 s | 2 |
| Color Quest | 30 s | 2 |
| Gesture Genius | 20 s | 2 |
| Build & Match | 60 s | 3 |

## How a session works

1. **Dashboard:** start a tournament or load a sample session.
2. **Teams & Roster:** change the family name and move players between teams.
3. **Games:** choose one of the five challenges.
4. **Arena:** run the countdown, then upload gameplay media or capture a webcam still.
5. **AI Referee:** optionally enter a Gemini API key, run the analysis, and review the decision before awarding points.
6. **Leaderboard:** compare team scores and MVPs and review the match log.

## Tech stack

- **React 18** for the interface and tournament state
- **Vite 6** for development and production builds
- **Tailwind CSS 3** for styling
- **Lucide React** for icons
- **Browser MediaDevices and Canvas APIs** for webcam capture
- **Google Gemini API** (optional) for AI referee image analysis

## Project structure

```text
src/
  App.jsx       App screens, tournament logic, and AI referee flow
  i18n.jsx      English and Arabic translations
  main.jsx      React entry point
  styles.css    Global styles
index.html      Vite entry page
```

## Running locally

Use Node.js 20.19+ or 22.12+ and a modern browser. Install the project dependencies with your package manager, then start the Vite development server and open the local address it prints.

No environment variables are required. The optional Gemini API key is entered in the app's AI Referee screen for the current session. Webcam capture requires `localhost` or an HTTPS page; on other devices, use the upload option or serve the app over HTTPS.

## Limitations and next steps

This is a self-contained frontend prototype, not a production-grade referee system.

- Without a working Gemini API key, referee results are predetermined demo outputs, not computer-vision measurements.
- The Gemini path evaluates one captured image, even when a video was uploaded. It does not perform frame-by-frame tracking or verified possession timing.
- The API key is entered in the browser and requests go directly to Google. A public production version should use an authenticated server-side proxy with rate limits and media/privacy controls.
- Scores live in React memory only and reset on refresh. There is no database, login, or multi-device sync yet.
- Webcam capture is a still image; video recording is not implemented.
- Future upgrades could include persistent tournament data, authentication, upload validation, camera consent flows, manual referee override, real video/pose/ball tracking, and automated tests.

## Team

Created by **Shoaib and team**. Additional team members will be credited here as they join the project.

## License

This project is available under the [MIT License](LICENSE).
