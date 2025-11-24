import { ProficiencyLevel, LearningGoal, LearningStyle, Budget } from './types';
import { BookOpen, Gamepad2, Mic, GraduationCap, Briefcase, Globe, Coins, CreditCard, Award } from 'lucide-react';

export const LEVELS = [
  { value: ProficiencyLevel.BEGINNER, label: 'Beginner', description: 'I am just starting out or know very basics.', icon: BookOpen },
  { value: ProficiencyLevel.INTERMEDIATE, label: 'Intermediate', description: 'I can hold a conversation but make mistakes.', icon: Globe },
  { value: ProficiencyLevel.ADVANCED, label: 'Advanced', description: 'I want to refine my fluency and nuance.', icon: GraduationCap },
];

export const GOALS = [
  { value: LearningGoal.SPEAKING, label: 'Speaking', icon: Mic },
  { value: LearningGoal.GRAMMAR, label: 'Grammar', icon: BookOpen },
  { value: LearningGoal.VOCABULARY, label: 'Vocabulary', icon: Award },
  { value: LearningGoal.EXAM_PREP, label: 'Exams', icon: GraduationCap },
  { value: LearningGoal.BUSINESS, label: 'Business', icon: Briefcase },
  { value: LearningGoal.TRAVEL, label: 'Travel', icon: Globe },
];

export const STYLES = [
  { value: LearningStyle.GAMIFIED, label: 'Gamified', description: 'Learn through games, points, and streaks.', icon: Gamepad2 },
  { value: LearningStyle.ACADEMIC, label: 'Structured', description: 'Traditional lessons and curriculum.', icon: BookOpen },
  { value: LearningStyle.IMMERSIVE, label: 'Immersive', description: 'Learn by listening and watching.', icon: Globe },
  { value: LearningStyle.CONVERSATIONAL, label: 'Conversational', description: 'Practice with chatbots or real people.', icon: Mic },
];

export const BUDGETS = [
  { value: Budget.FREE, label: 'Mostly Free', icon: Coins },
  { value: Budget.FREEMIUM, label: 'Freemium', icon: CreditCard },
  { value: Budget.PAID, label: 'Paid Subscription', icon: Award },
];
