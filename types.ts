export enum TaskType {
  SURVEY = 'SURVEY',
  SOCIAL_SHARE = 'SOCIAL_SHARE',
  SEARCH = 'SEARCH',
  APP_TEST = 'APP_TEST',
  AI_CHALLENGE = 'AI_CHALLENGE',
  WHATSAPP = 'WHATSAPP',
  FIELD_WORK = 'FIELD_WORK'
}

export enum TaskStatus {
  AVAILABLE = 'AVAILABLE',
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED'
}

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: number; // Points
  type: TaskType;
  status: TaskStatus;
  tags: string[];
  expiresIn: string;
  location?: string;
  linkToPage?: Page; // New field to link task to internal page
  url?: string; // External link for the task
  maxParticipants?: number; // Limit on number of users
  currentParticipants?: number; // Current count of users
  postedBy?: {
    name: string;
    avatar?: string;
    isVerified?: boolean;
  };
}

export interface User {
  id: string;
  name: string;
  phone: string;
  balance: number;
  avatar: string;
  referrals: number;
}

export enum Page {
  AUTH = 'AUTH',
  HOME = 'HOME',
  WITHDRAW = 'WITHDRAW',
  CREATE = 'CREATE',
  PROFILE = 'PROFILE',
  HISTORY = 'HISTORY',
  LEADERBOARD = 'LEADERBOARD',
  CONTACT_GAIN = 'CONTACT_GAIN',
  REFERRAL = 'REFERRAL'
}

export interface WithdrawProvider {
  id: string;
  name: string;
  logo: string; // Emoji or URL
}