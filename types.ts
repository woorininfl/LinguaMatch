export enum ProficiencyLevel {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
}

export enum LearningGoal {
  SPEAKING = 'Improve Speaking & Pronunciation',
  GRAMMAR = 'Master Grammar',
  VOCABULARY = 'Expand Vocabulary',
  EXAM_PREP = 'Prepare for Exams (TOEFL/IELTS)',
  BUSINESS = 'Business English',
  TRAVEL = 'Travel Basics',
}

export enum LearningStyle {
  GAMIFIED = 'Gamified & Fun',
  ACADEMIC = 'Structured & Academic',
  IMMERSIVE = 'Immersive (Audio/Video)',
  CONVERSATIONAL = 'Chat & Interaction',
}

export enum Budget {
  FREE = 'Free / Ad-supported',
  FREEMIUM = 'Freemium (Free with paid features)',
  PAID = 'Paid Subscription',
}

export interface UserPreferences {
  level: ProficiencyLevel;
  goal: LearningGoal;
  style: LearningStyle;
  budget: Budget;
}

export interface AppRecommendation {
  id: string;
  name: string;
  developer: string;
  description: string;
  reason: string;
  rating: string;
  link: string;
}

export interface StepProps {
  onNext: (data: Partial<UserPreferences>) => void;
  onBack?: () => void;
  currentValue?: any;
}