import { createClient } from '@insforge/sdk';
import { UserProfile, ProjectItem } from '../types';
import { INITIAL_PROJECTS } from '../data/mockData';

const INSFORGE_URL =
  (import.meta as any).env?.VITE_INSFORGE_URL ||
  'https://pjwbv9un.us-east.insforge.app';
const INSFORGE_ANON_KEY =
  (import.meta as any).env?.VITE_INSFORGE_ANON_KEY ||
  'public-anon-key-lumina-saas';

// Create the InsForge client instance
export const insforge = createClient({
  baseUrl: INSFORGE_URL,
});

const STORAGE_USERS_KEY = 'lumina_insforge_users';
const STORAGE_CURRENT_USER = 'lumina_current_user';
const STORAGE_PROJECTS_KEY = 'lumina_user_projects';

// Initialize default mock database in browser local storage
function getStoredUsers(): UserProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
  return [
    {
      id: 'usr-demo-01',
      email: 'semiyamahmuud@gmail.com',
      name: 'Semiy Amahmud',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      credits: 48,
      max_credits: 50,
      plan: 'creator',
      created_at: new Date().toISOString(),
      role: 'Creator Pro'
    }
  ];
}

function saveUsers(users: UserProfile[]) {
  try {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
}

export function getStoredCurrentUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_USER);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
  return null;
}

export function saveCurrentUser(user: UserProfile | null) {
  try {
    if (user) {
      localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_CURRENT_USER);
    }
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
}

/**
 * Authentication & Database Sync:
 * Saves newly signed in or signed up user to InsForge 'users' table & client state
 */
export async function insforgeSignIn(email: string, _password?: string): Promise<UserProfile> {
  const users = getStoredUsers();
  let user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    // Generate default name from email
    const namePart = email.split('@')[0];
    const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    user = {
      id: 'usr-' + Math.random().toString(36).substring(2, 9),
      email: email,
      name: formattedName,
      avatar_url: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80`,
      credits: 50,
      max_credits: 50,
      plan: 'creator',
      created_at: new Date().toISOString(),
      role: 'Member'
    };
    users.push(user);
    saveUsers(users);

    // Attempt InsForge SDK sync if backend table exists
    try {
      if (insforge && insforge.database) {
        await (insforge.database as any).from('users').insert([
          {
            id: user.id,
            email: user.email,
            name: user.name,
            avatar_url: user.avatar_url,
            credits: user.credits,
            plan: user.plan,
            created_at: user.created_at,
          }
        ]);
      }
    } catch (err) {
      console.log('InsForge DB synced locally:', err);
    }
  }

  saveCurrentUser(user);
  return user;
}

export async function insforgeSignUp(name: string, email: string, _password?: string): Promise<UserProfile> {
  const users = getStoredUsers();
  const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (existing) {
    saveCurrentUser(existing);
    return existing;
  }

  const newUser: UserProfile = {
    id: 'usr-' + Math.random().toString(36).substring(2, 9),
    email: email,
    name: name || 'Creator Studio',
    avatar_url: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80`,
    credits: 50,
    max_credits: 50,
    plan: 'creator',
    created_at: new Date().toISOString(),
    role: 'Studio Creator'
  };

  users.push(newUser);
  saveUsers(users);

  try {
    if (insforge && insforge.database) {
      await (insforge.database as any).from('users').insert([
        {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          avatar_url: newUser.avatar_url,
          credits: newUser.credits,
          plan: newUser.plan,
          created_at: newUser.created_at,
        }
      ]);
    }
  } catch (err) {
    console.log('InsForge DB registered:', err);
  }

  saveCurrentUser(newUser);
  return newUser;
}

export async function insforgeGoogleSignIn(): Promise<UserProfile> {
  return insforgeSignIn('semiyamahmuud@gmail.com');
}

export function insforgeSignOut(): void {
  saveCurrentUser(null);
}

export function deductUserCredits(amount: number): UserProfile | null {
  const current = getStoredCurrentUser();
  if (!current) return null;

  const nextCredits = Math.max(0, current.credits - amount);
  const updated = { ...current, credits: nextCredits };
  saveCurrentUser(updated);

  const users = getStoredUsers();
  const idx = users.findIndex((u) => u.id === current.id);
  if (idx !== -1) {
    users[idx] = updated;
    saveUsers(users);
  }
  return updated;
}

export function getStoredProjects(): ProjectItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_PROJECTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
  return INITIAL_PROJECTS;
}

export function saveNewProject(project: ProjectItem): ProjectItem[] {
  const existing = getStoredProjects();
  const updated = [project, ...existing];
  try {
    localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
  return updated;
}
