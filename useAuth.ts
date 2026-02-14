import { useState, useCallback } from 'react';
import type { User } from '@/types';

const DEMO_USERS: Record<string, { password: string; user: User }> = {
  'researcher@deepresearch.ai': {
    password: 'research123',
    user: {
      id: 'usr_001',
      email: 'researcher@deepresearch.ai',
      name: 'Dr. Sarah Chen',
      avatar: undefined,
    },
  },
  'demo@example.com': {
    password: 'demo',
    user: {
      id: 'usr_002',
      email: 'demo@example.com',
      name: 'Demo User',
      avatar: undefined,
    },
  },
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('dr_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);

    // Simulate API call delay
    await new Promise((r) => setTimeout(r, 800));

    const entry = DEMO_USERS[email];
    if (entry && entry.password === password) {
      setUser(entry.user);
      localStorage.setItem('dr_user', JSON.stringify(entry.user));
      localStorage.setItem('dr_token', `jwt_${Date.now()}_${Math.random().toString(36).substring(7)}`);
      setLoading(false);
      return true;
    }

    // Allow any email/password for demo purposes
    const newUser: User = {
      id: `usr_${Date.now()}`,
      email,
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    };
    setUser(newUser);
    localStorage.setItem('dr_user', JSON.stringify(newUser));
    localStorage.setItem('dr_token', `jwt_${Date.now()}_${Math.random().toString(36).substring(7)}`);
    setLoading(false);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('dr_user');
    localStorage.removeItem('dr_token');
  }, []);

  return { user, error, loading, login, logout };
}
