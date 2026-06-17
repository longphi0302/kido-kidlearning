# Kiddio v2.0 - Personal AI Tutor Platform

Kiddio is a cutting-edge educational platform designed for elementary and middle school students. It uses Generative AI to personalize every aspect of the learning journey.

## Key Features

- **Personalized Lessons**: Lessons crafted around the student's "Learning DNA".
- **AI Tutor (Kiddio)**: A friendly streaming AI buddy that guides students through difficult problems using tool-assisted hints.
- **Intelligent Knowledge Extraction**: Ingest PDFs, URLs, and Videos to automatically populate the Knowledge Graph.
- **Adaptive Assessments**: Quizzes that adjust in real-time to student mastery levels.
- **Teacher & Parent Copilots**: Automated reporting and lesson planning tools.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + ShadCN UI
- **Backend**: Firebase Auth & Firestore
- **AI Engine**: Genkit with multiple models (Gemini, GPT-4o, Claude)
- **Fonts**: Space Grotesk (Headlines) & Inter (Body)
- **Theme**: Indigo-Purple palette for growth and wisdom.

## Architecture

The project follows a modular structure:
- `/src/ai`: All Genkit flows and AI logic.
- `/src/app`: Next.js pages and layouts using App Router.
- `/src/components`: UI components organized by feature (dashboard, tutor, content).
- `/src/hooks`: Custom React hooks for global state and hardware interactions.
