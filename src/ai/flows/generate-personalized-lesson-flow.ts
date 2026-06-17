'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating personalized lessons.
 *
 * - generatePersonalizedLesson - A function that handles the personalized lesson generation process.
 * - GeneratePersonalizedLessonInput - The input type for the generatePersonalizedLesson function.
 * - GeneratePersonalizedLessonOutput - The return type for the generatePersonalizedLesson function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GradeLevelSchema = z.enum([
  'Lớp 1',
  'Lớp 2',
  'Lớp 3',
  'Lớp 4',
  'Lớp 5',
  'Lớp 6',
  'Lớp 7',
  'Lớp 8',
  'Lớp 9',
]);

const LessonTypeSchema = z.enum(['Cơ bản', 'Nâng cao', 'Ôn tập', 'Cá nhân hóa']);

const DurationMinutesSchema = z.enum(['10', '15', '20', '30', '45', '60']);

const StudentLearningDNASchema = z.object({
  visualLearning: z.boolean().describe('True if the student prefers learning through images, diagrams, colors.'),
  auditoryLearning: z.boolean().describe('True if the student prefers learning through explanations, sounds.'),
  readingLearning: z.boolean().describe('True if the student prefers learning through text, notes.'),
  kinestheticLearning: z.boolean().describe('True if the student prefers learning through hands-on activities, interaction.'),
  lovesStories: z.boolean().describe('True if the student loves stories.'),
  lovesChallenges: z.boolean().describe('True if the student loves challenges and competition.'),
  lovesGames: z.boolean().describe('True if the student loves gamified learning.'),
  lovesCollaboration: z.boolean().describe('True if the student loves learning with peers.'),
  favoriteCharacter: z.string().optional().describe('The student\'s favorite character, if any, for personalization.'),
  favoriteTopics: z.array(z.string()).optional().describe('A list of student\'s favorite topics.'),
});

const StudentBrainSchema = z.object({
  strongSkills: z.array(z.string()).describe('A list of skills the student has mastered.'),
  weakSkills: z.array(z.string()).describe('A list of skills the student struggles with.'),
  commonMistakes: z.array(z.string()).describe('A list of common mistakes the student makes.'),
  learningPace: z.enum(['fast', 'average', 'slow']).describe('The student\'s learning pace.'),
  recentQuizPerformance: z.array(z.object({
    topic: z.string().describe('The topic of the quiz.'),
    score: z.number().describe('The score received in the quiz (0-100).'),
  })).optional().describe('Recent quiz performance data.'),
});

const GeneratePersonalizedLessonInputSchema = z.object({
  topic: z.string().describe('The subject or skill the lesson should cover.'),
  gradeLevel: GradeLevelSchema.describe('The student\'s current grade level.'),
  lessonType: LessonTypeSchema.describe('The type of lesson to generate.'),
  durationMinutes: DurationMinutesSchema.describe('The desired duration of the lesson in minutes.'),
  studentLearningDNA: StudentLearningDNASchema.describe('The student\'s learning preferences and style.'),
  studentBrain: StudentBrainSchema.describe('The student\'s current knowledge state, strengths, and weaknesses.'),
});
export type GeneratePersonalizedLessonInput = z.infer<typeof GeneratePersonalizedLessonInputSchema>;

const GeneratePersonalizedLessonOutputSchema = z.object({
  title: z.string().describe('The title of the lesson.'),
  hook: z.string().describe('An engaging opening for the lesson, personalized to the student.'),
  conceptsIntroduced: z.array(z.object({
    name: z.string().describe('The name of the concept.'),
    explanation: z.string().describe('A detailed explanation of the concept.'),
    visualAidDescription: z.string().optional().describe('A description for a visual aid, if applicable. E.g., A diagram showing the parts of a plant, An animated GIF demonstrating addition.'),
  })).describe('Key concepts introduced in the lesson.'),
  examples: z.array(z.object({
    description: z.string().describe('Description of the example problem.'),
    solution: z.string().describe('Step-by-step solution to the example.'),
  })).describe('Illustrative examples with solutions.'),
  guidedPractice: z.array(z.object({
    question: z.string().describe('The guided practice question.'),
    hint: z.string().optional().describe('A hint for the question.'),
  })).describe('Practice questions with step-by-step guidance.'),
  independentPractice: z.array(z.object({
    question: z.string().describe('The independent practice question.'),
    answer: z.string().describe('The correct answer to the question.'),
  })).describe('Practice questions without guidance.'),
  summary: z.string().describe('A concluding summary of the lesson, linking to old knowledge and suggesting next steps.'),
  estimatedTimeMinutes: z.number().describe('The estimated time to complete the lesson in minutes.'),
});
export type GeneratePersonalizedLessonOutput = z.infer<typeof GeneratePersonalizedLessonOutputSchema>;

const generateLessonPrompt = ai.definePrompt({
  name: 'generatePersonalizedLessonPrompt',
  input: { schema: GeneratePersonalizedLessonInputSchema },
  output: { schema: GeneratePersonalizedLessonOutputSchema },
  prompt: `You are an AI-powered expert educator specializing in creating highly personalized and engaging lessons for students. Your goal is to design a lesson plan that is perfectly tailored to the student's learning style, current knowledge, and preferences. You must make the lesson effective, engaging, and easy to understand.
Use the provided 'Student Learning DNA' to adapt the presentation style (e.g., more visuals, stories, hands-on activities).
Use the 'Student Brain' to focus on weak skills, reinforce strong ones, and explicitly address common mistakes. Adjust complexity based on learning pace.
The lesson should be structured according to the output schema.
The language should be appropriate for a student of {{gradeLevel}}. Please ensure all explanations and examples are suitable for this age group.

---
**Student Information:**

**Learning DNA:**
Visual Learner: {{studentLearningDNA.visualLearning}}
Auditory Learner: {{studentLearningDNA.auditoryLearning}}
Reading Learner: {{studentLearningDNA.readingLearning}}
Kinesthetic Learner: {{studentLearningDNA.kinestheticLearning}}
Loves Stories: {{studentLearningDNA.lovesStories}}
Loves Challenges: {{studentLearningDNA.lovesChallenges}}
Loves Gamified: {{studentLearningDNA.lovesGames}}
Loves Collaboration: {{studentLearningDNA.lovesCollaboration}}
{{#if studentLearningDNA.favoriteCharacter}}Favorite Character: {{studentLearningDNA.favoriteCharacter}}{{/if}}
{{#if studentLearningDNA.favoriteTopics}}Favorite Topics: {{studentLearningDNA.favoriteTopics}}{{/if}}

**Student Brain:**
Strong Skills: {{studentBrain.strongSkills}}
Weak Skills: {{studentBrain.weakSkills}}
Common Mistakes: {{studentBrain.commonMistakes}}
Learning Pace: {{studentBrain.learningPace}}
{{#if studentBrain.recentQuizPerformance}}
Recent Quiz Performance:
{{#each studentBrain.recentQuizPerformance}}
- Topic: {{this.topic}}, Score: {{this.score}}
{{/each}}
{{/if}}

---
**Lesson Guidelines:**
- Create a personalized lesson for a student on the topic of '{{topic}}'.
- The desired lesson type is '{{lessonType}}' and should last approximately '{{durationMinutes}}' minutes. The 'estimatedTimeMinutes' in the output must match this exactly.
- For `hook`, make it highly engaging and use student's `favoriteCharacter` or `lovesStories` preference if applicable.
- For `conceptsIntroduced`, if `studentLearningDNA.visualLearning` is true, ensure to include a descriptive `visualAidDescription` for each concept.
- If `studentLearningDNA.kinestheticLearning` is true, emphasize more interactive elements in `guidedPractice` and `independentPractice` questions.
- If `studentBrain.weakSkills` or `studentBrain.commonMistakes` relate to the `topic`, explicitly address them with clear explanations and targeted practice.
- The `examples` and `practice` questions should be tailored to the `gradeLevel` and `learningPace` (e.g., more complex for 'fast' learners, simpler for 'slow' learners).
- The `summary` should reinforce key takeaways and suggest logical next steps or related topics. If `studentLearningDNA.lovesChallenges` is true, conclude with a suggestion for a relevant challenge.

Please generate the lesson plan strictly following the JSON schema provided in the output description.`,
});

const generatePersonalizedLessonFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedLessonFlow',
    inputSchema: GeneratePersonalizedLessonInputSchema,
    outputSchema: GeneratePersonalizedLessonOutputSchema,
  },
  async (input) => {
    const { output } = await generateLessonPrompt(input);
    return output!;
  },
);

export async function generatePersonalizedLesson(input: GeneratePersonalizedLessonInput): Promise<GeneratePersonalizedLessonOutput> {
  return generatePersonalizedLessonFlow(input);
}
