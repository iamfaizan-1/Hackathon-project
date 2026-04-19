import { useState, useEffect } from 'react';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'need-help' | 'can-help' | 'both';
  location: string;
  skills: string[];
  bio: string;
  trustScore: number;
  contributions: number;
  badges: string[];
  avatar: string;
}

const DEFAULT_USER: UserProfile = {
  id: 'user-1',
  name: 'Ayesha Khan',
  email: 'community@helpub.ai',
  role: 'both',
  location: 'Karachi',
  skills: ['Figma', 'UI/UX', 'HTML/CSS', 'Career Guidance'],
  bio: 'Passionate about helping others grow through mentorship and design feedback.',
  trustScore: 100,
  contributions: 35,
  badges: ['Design Ally', 'Fast Responder', 'Top Mentor'],
  avatar: 'AK',
};

export function useUserProfile() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('helplytics_user');
    if (stored) {
      try {
        setUserProfile(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse user profile:', error);
        setUserProfile(DEFAULT_USER);
      }
    } else {
      setUserProfile(DEFAULT_USER);
    }
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever it changes
  useEffect(() => {
    if (userProfile && !isLoading) {
      localStorage.setItem('helplytics_user', JSON.stringify(userProfile));
    }
  }, [userProfile, isLoading]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUserProfile((prev) => (prev ? { ...prev, ...updates } : null));
  };

  const updateSkills = (skills: string[]) => {
    setUserProfile((prev) => (prev ? { ...prev, skills } : null));
  };

  const addBadge = (badge: string) => {
    setUserProfile((prev) =>
      prev && !prev.badges.includes(badge)
        ? { ...prev, badges: [...prev.badges, badge] }
        : prev
    );
  };

  const incrementContributions = (amount: number = 1) => {
    setUserProfile((prev) =>
      prev
        ? { ...prev, contributions: prev.contributions + amount }
        : null
    );
  };

  return {
    userProfile,
    isLoading,
    updateProfile,
    updateSkills,
    addBadge,
    incrementContributions,
  };
}
