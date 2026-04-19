import { useState, useEffect } from 'react';

export interface HelpRequest {
  id: string;
  title: string;
  description: string;
  category: string;
  urgency: 'low' | 'medium' | 'high';
  tags: string[];
  requesterName: string;
  requesterAvatar: string;
  requesterLocation: string;
  helpersInterested: number;
  status: 'open' | 'in-progress' | 'solved';
  createdAt: string;
  resolvedAt?: string;
}

const DEFAULT_REQUESTS: HelpRequest[] = [
  {
    id: 'req-1',
    title: 'Need help making my portfolio responsive before demo day',
    description:
      'My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening. Looking for someone comfortable with CSS grids and media queries.',
    category: 'Web Development',
    urgency: 'high',
    tags: ['HTML/CSS', 'Responsive', 'Portfolio'],
    requesterName: 'Sara Noor',
    requesterAvatar: 'SN',
    requesterLocation: 'Karachi',
    helpersInterested: 2,
    status: 'open',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-2',
    title: 'Looking for Figma feedback on a volunteer event poster',
    description:
      'I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy. Design review experience appreciated.',
    category: 'Design',
    urgency: 'medium',
    tags: ['Figma', 'Poster', 'Design Review'],
    requesterName: 'Ayesha Khan',
    requesterAvatar: 'AK',
    requesterLocation: 'Lahore',
    helpersInterested: 1,
    status: 'open',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-3',
    title: 'Need mock interview support for internship applications',
    description:
      'Applying to frontend internships and need someone to practice behavioral and technical interview questions with me. Entry-level frontend interviews.',
    category: 'Career',
    urgency: 'low',
    tags: ['Interview Prep', 'Career', 'Frontend'],
    requesterName: 'Hassan Ali',
    requesterAvatar: 'HA',
    requesterLocation: 'Remote',
    helpersInterested: 3,
    status: 'open',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-4',
    title: 'Debugging JavaScript quiz app - async issues',
    description:
      'Building a quiz app and running into async/await problems when fetching questions. Getting race conditions and undefined states. Could use debugging help.',
    category: 'Web Development',
    urgency: 'high',
    tags: ['JavaScript', 'Debugging', 'Review'],
    requesterName: 'Ali Khan',
    requesterAvatar: 'AK',
    requesterLocation: 'Islamabad',
    helpersInterested: 2,
    status: 'in-progress',
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-5',
    title: 'Python data analysis help - pandas groupby confusion',
    description:
      'Working on a project analyzing student performance data. Stuck on groupby operations and aggregation. Data science mentor would be ideal.',
    category: 'Data Science',
    urgency: 'medium',
    tags: ['Python', 'Data Analysis', 'Pandas'],
    requesterName: 'Zara Ahmed',
    requesterAvatar: 'ZA',
    requesterLocation: 'Karachi',
    helpersInterested: 1,
    status: 'solved',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    resolvedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-6',
    title: 'React hooks and state management patterns',
    description:
      'Learning React and confused about when to use useState vs useReducer. Building a form with complex state and need guidance on best practices.',
    category: 'Web Development',
    urgency: 'low',
    tags: ['React', 'Hooks', 'State Management'],
    requesterName: 'Bilal Hassan',
    requesterAvatar: 'BH',
    requesterLocation: 'Lahore',
    helpersInterested: 4,
    status: 'open',
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-7',
    title: 'UI/UX feedback on mobile app wireframes',
    description:
      'Designed wireframes for a habit tracking app. Looking for UX critique on user flows and information architecture from experienced designers.',
    category: 'Design',
    urgency: 'low',
    tags: ['UI/UX', 'Wireframes', 'Mobile'],
    requesterName: 'Maha Khan',
    requesterAvatar: 'MK',
    requesterLocation: 'Karachi',
    helpersInterested: 2,
    status: 'open',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'req-8',
    title: 'GitHub collaboration workflow - merge conflicts',
    description:
      'Working on a team project and hitting merge conflict issues. Need help understanding git workflows and conflict resolution for team development.',
    category: 'Development',
    urgency: 'medium',
    tags: ['Git/GitHub', 'Collaboration', 'Tools'],
    requesterName: 'Omar Rashid',
    requesterAvatar: 'OR',
    requesterLocation: 'Remote',
    helpersInterested: 1,
    status: 'open',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
];

export function useRequests() {
  const [requests, setRequests] = useState<HelpRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('helplytics_requests');
    if (stored) {
      try {
        setRequests(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse requests:', error);
        setRequests(DEFAULT_REQUESTS);
      }
    } else {
      setRequests(DEFAULT_REQUESTS);
    }
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('helplytics_requests', JSON.stringify(requests));
    }
  }, [requests, isLoading]);

  const addRequest = (request: Omit<HelpRequest, 'id' | 'createdAt'>) => {
    const newRequest: HelpRequest = {
      ...request,
      id: `req-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setRequests((prev) => [newRequest, ...prev]);
    return newRequest;
  };

  const updateRequest = (id: string, updates: Partial<HelpRequest>) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, ...updates } : req))
    );
  };

  const markAsSolved = (id: string) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id
          ? { ...req, status: 'solved', resolvedAt: new Date().toISOString() }
          : req
      )
    );
  };

  const getRequestsByCategory = (category: string) => {
    return requests.filter(
      (req) => req.category === category || category === 'all'
    );
  };

  const getRequestsByUrgency = (urgency: string) => {
    return requests.filter(
      (req) => req.urgency === urgency || urgency === 'all'
    );
  };

  const filterRequests = (
    category: string = 'all',
    urgency: string = 'all',
    status: string = 'open'
  ) => {
    return requests.filter(
      (req) =>
        (category === 'all' || req.category === category) &&
        (urgency === 'all' || req.urgency === urgency) &&
        (status === 'all' || req.status === status)
    );
  };

  return {
    requests,
    isLoading,
    addRequest,
    updateRequest,
    markAsSolved,
    getRequestsByCategory,
    getRequestsByUrgency,
    filterRequests,
  };
}
