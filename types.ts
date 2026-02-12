
export type UserRole = 'Founder' | 'Investor' | 'Talent' | null;

export type InvestmentType = 'Skill' | 'Money' | 'Idea';

export interface Profile {
  id: string;
  name: string;
  role: UserRole;
  title: string;
  avatar: string;
  type: InvestmentType;
  bio: string;
  tags: string[];
  isLocked: boolean;
}

export interface ReadinessResult {
  score: number;
  status: string;
  gaps: string[];
  recommendations: string[];
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: 'Talk' | 'Networking' | 'Workshop';
}

export interface PodcastEpisode {
  id: string;
  title: string;
  guest: string;
  duration: string;
  thumbnail: string;
}
