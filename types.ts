export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  credits: number;
  max_credits: number;
  plan: 'free' | 'creator' | 'studio';
  created_at: string;
  role?: string;
}

export type AIToolCategory =
  | 'skin-face'
  | 'beauty'
  | 'fashion'
  | 'hair-beard'
  | 'extras';

export interface AITool {
  id: string;
  name: string;
  category: AIToolCategory;
  categoryLabel: string;
  description: string;
  shortDesc: string;
  image: string;
  beforeImage: string;
  afterImage: string;
  badge?: string;
  creditsCost: number;
  features: string[];
  options?: {
    name: string;
    type: 'slider' | 'select' | 'toggle';
    min?: number;
    max?: number;
    default: number | string | boolean;
    options?: string[];
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  toolId: string;
  toolName: string;
  category: AIToolCategory;
  thumbnail: string;
  beforeImage: string;
  afterImage: string;
  createdAt: string;
  resolution: string;
  status: 'completed' | 'processing' | 'draft';
}

export interface StudioTemplate {
  id: string;
  title: string;
  category: AIToolCategory;
  image: string;
  prompt: string;
  tags: string[];
  popularity: number;
}
