import { useState, useEffect } from 'react';

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  skills: string[];
  contributions: number;
  trustScore: number;
  badges: string[];
  location: string;
  rank: number;
}

const DEFAULT_LEADERBOARD: LeaderboardEntry[] = [
  {
    id: 'user-2',
    name: 'Hassan Ali',
    avatar: 'HA',
    skills: ['JavaScript', 'React', 'Git/GitHub'],
    contributions: 24,
    trustScore: 88,
    badges: ['Code Rescuer', 'Bug Hunter'],
    location: 'Islamabad',
    rank: 2,
  },
  {
    id: 'user-3',
    name: 'Sara Noor',
    avatar: 'SN',
    skills: ['Python', 'Data Analysis'],
    contributions: 11,
    trustScore: 74,
    badges: ['Community Voice'],
    location: 'Karachi',
    rank: 3,
  },
  {
    id: 'user-4',
    name: 'Maha Khan',
    avatar: 'MK',
    skills: ['Figma', 'UI/UX Design'],
    contributions: 18,
    trustScore: 92,
    badges: ['Design Expert', 'Top Mentor'],
    location: 'Lahore',
    rank: 1,
  },
  {
    id: 'user-5',
    name: 'Bilal Hassan',
    avatar: 'BH',
    skills: ['React', 'Node.js', 'TypeScript'],
    contributions: 15,
    trustScore: 85,
    badges: ['Fast Responder'],
    location: 'Remote',
    rank: 4,
  },
  {
    id: 'user-6',
    name: 'Zara Ahmed',
    avatar: 'ZA',
    skills: ['Python', 'Machine Learning', 'Data Science'],
    contributions: 9,
    trustScore: 79,
    badges: ['AI Expert'],
    location: 'Karachi',
    rank: 5,
  },
];

export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('helplytics_leaderboard');
    if (stored) {
      try {
        setLeaderboard(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse leaderboard:', error);
        setLeaderboard(DEFAULT_LEADERBOARD);
      }
    } else {
      setLeaderboard(DEFAULT_LEADERBOARD);
    }
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('helplytics_leaderboard', JSON.stringify(leaderboard));
    }
  }, [leaderboard, isLoading]);

  const updateLeaderboard = (updates: Partial<LeaderboardEntry>[]) => {
    setLeaderboard((prev) => {
      const updated = [...prev];
      updates.forEach((update) => {
        const index = updated.findIndex((entry) => entry.id === update.id);
        if (index !== -1) {
          updated[index] = { ...updated[index], ...update };
        }
      });
      // Re-sort and re-rank
      return updated
        .sort((a, b) => b.contributions - a.contributions)
        .map((entry, index) => ({ ...entry, rank: index + 1 }));
    });
  };

  const addContribution = (userId: string, amount: number = 1) => {
    setLeaderboard((prev) => {
      const updated = prev.map((entry) =>
        entry.id === userId
          ? { ...entry, contributions: entry.contributions + amount }
          : entry
      );
      // Re-sort and re-rank
      return updated
        .sort((a, b) => b.contributions - a.contributions)
        .map((entry, index) => ({ ...entry, rank: index + 1 }));
    });
  };

  const getTopHelpers = (limit: number = 10) => {
    return leaderboard.slice(0, limit);
  };

  const getHelperByUserId = (userId: string) => {
    return leaderboard.find((entry) => entry.id === userId);
  };

  const getRankByUserId = (userId: string) => {
    const entry = leaderboard.find((entry) => entry.id === userId);
    return entry?.rank ?? null;
  };

  return {
    leaderboard,
    isLoading,
    updateLeaderboard,
    addContribution,
    getTopHelpers,
    getHelperByUserId,
    getRankByUserId,
  };
}
