
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-teacher-exam-flow.ts';
import '@/ai/flows/generate-similar-homework-problems-flow.ts';
import '@/ai/flows/generate-lesson-plan-flow.ts';
import '@/ai/flows/generate-practice-quiz-flow.ts';
import '@/ai/flows/generate-personalized-lesson-flow.ts';
import '@/ai/flows/chat-with-ai-tutor-flow.ts';
import '@/ai/flows/extract-knowledge-flow.ts';
