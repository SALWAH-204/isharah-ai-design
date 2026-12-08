# Isharah AI | إشارة

**An accessibility-focused, bilingual web prototype for sign-language communication and learning.**

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

## Overview

Isharah AI explores how technology can reduce communication barriers between sign-language users and the wider community. The project presents a mobile-style interface for translation workflows, accessible learning and quick communication in everyday situations.

## Design previews

| Text to sign | Sign to text | Learning |
| :---: | :---: | :---: |
| <img src="public/onboarding-text-to-sign.png" width="220" alt="Text-to-sign onboarding illustration"> | <img src="public/onboarding-sign-to-text.png" width="220" alt="Sign-to-text onboarding illustration"> | <img src="public/onboarding-learn.png" width="220" alt="Learning onboarding illustration"> |

*Existing onboarding illustrations from the project, not screenshots of a deployed application.*

## Features

- **Text-to-sign prototype:** text input, suggested phrases, an avatar preview and playback controls.
- **Sign-to-text prototype:** simulated camera recording, analysis states and sample translation results, with browser speech synthesis and clipboard support.
- **Learning experience:** category-based lesson screens, quizzes and example progress indicators.
- **Emergency communication:** large, high-contrast Arabic messages that users can display to people nearby.
- **Localization and accessibility:** Arabic and English interface dictionaries, RTL/LTR layout support, theme and font-size settings.
- **Mobile-style navigation:** onboarding, login, home, profile and settings screens.

## Project status

This repository is an interactive front-end proof of concept, not a production AI translation service. Sign recognition and avatar translation are simulated; no trained recognition model or live camera inference is implemented in the reviewed translation screens. Learning content and progress examples are illustrative. The emergency screen displays messages rather than contacting emergency services.

## Technology stack

| Technology | Purpose |
| --- | --- |
| Next.js and React | Application and interactive components |
| TypeScript | Typed application state and components |
| Tailwind CSS | Styling and layout |
| Lucide React | Interface icons |
| React Context | Navigation, localization and shared settings |
| Web Speech API | Reading sample translation text aloud |

## Project structure

```text
app/                         # Next.js entry point and global styles
components/prototype/
  screens/                   # Translation, learning and other screens
  app-context.ts             # Shared application state
  i18n.ts                    # Arabic and English translations
  prototype-shell.tsx        # Prototype container
components/ui/               # Reusable UI elements
lib/                         # Utilities
public/                      # Illustrations and icons
```

## Getting started

Install Node.js compatible with Next.js 16 (20.9 or later) and pnpm, then run:

```bash
git clone https://github.com/SALWAH-204/isharah-ai-design.git
cd isharah-ai-design
pnpm install
pnpm dev
```

Open http://localhost:3000 in your browser. To attempt a production build, run `pnpm build`.

## Future development

- Integrate a sign-language recognition model with real camera input.
- Develop linguistically accurate sign generation with validated datasets and specialist feedback.
- Replace illustrative learning data with reviewed educational content.
- Add secure authentication, persistent learning progress and accessibility testing with intended users.

## Portfolio

Maintained in the [SALWAH-204](https://github.com/SALWAH-204) portfolio. This project demonstrates front-end prototyping, bilingual interface design, accessibility-oriented workflows and component-based development. Specific individual contributions are not documented here.

The project was bootstrapped with [v0](https://v0.app) and built using Next.js.
