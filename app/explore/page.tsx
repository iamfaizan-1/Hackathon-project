'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, Users, MessageCircle } from 'lucide-react';
import { useRequests, type HelpRequest } from '@/hooks/useRequests';
import { useUserProfile } from '@/hooks/useUserProfile';

const CATEGORIES = [
  'all',
  'Web Development',
  'Design',
  'Career',
  'Data Science',
  'Development',
  'Community',
];

const URGENCY_LEVELS = ['all', 'low', 'medium', 'high'];

function UrgencyBadge({ urgency }: { urgency: string }) {
  const colors = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${colors[urgency as keyof typeof colors]}`}>
      {urgency.charAt(0).toUpperCase() + urgency.slice(1)}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors = {
    open: 'bg-blue-100 text-blue-700',
    'in-progress': 'bg-amber-100 text-amber-700',
    solved: 'bg-green-100 text-green-700',
  };
  return (
    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${colors[status as keyof typeof colors]}`}>
      {status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function RequestCard({ request }: { request: HelpRequest }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/request/${request.id}`)}
      className="cursor-pointer rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-teal-300 hover:shadow-md"
    >
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex-1">
          <div className="mb-2 flex flex-wrap gap-2">
            <span className="inline-block rounded-full bg-teal-100 px-2.5 py-1 text-xs font-medium text-teal-700">
              {request.category}
            </span>
            <UrgencyBadge urgency={request.urgency} />
            <StatusBadge status={request.status} />
          </div>
          <h3 className="text-lg font-semibold text-slate-900">
            {request.title}
          </h3>
        </div>
      </div>

      {/* Description */}
      <p className="mb-4 line-clamp-2 text-slate-600">
        {request.description}
      </p>

      {/* Tags */}
      <div className="mb-4 flex flex-wrap gap-1">
        {request.tags.map((tag) => (
          <span
            key={tag}
            className="inline-block rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-200 pt-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-sm text-slate-600">
            <Users className="h-4 w-4" />
            {request.helpersInterested} interested
          </div>
          <div className="text-sm text-slate-600">
            {request.requesterLocation}
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-medium text-slate-900">
            {request.requesterName}
          </p>
          <p className="text-xs text-slate-500">
            {Math.floor((Date.now() - new Date(request.createdAt).getTime()) / 60000)}m ago
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ExplorePage() {
  const router = useRouter();
  const { userProfile, isLoading: userLoading } = useUserProfile();
  const { requests, isLoading: requestsLoading } = useRequests();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedUrgency, setSelectedUrgency] = useState('all');
  const [filteredRequests, setFilteredRequests] = useState<HelpRequest[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated && !userLoading && !userProfile) {
      router.push('/onboarding');
    }
  }, [isHydrated, userLoading, userProfile, router]);

  useEffect(() => {
    const filtered = requests.filter(
      (req) =>
        (selectedCategory === 'all' || req.category === selectedCategory) &&
        (selectedUrgency === 'all' || req.urgency === selectedUrgency)
    );
    setFilteredRequests(filtered);
  }, [requests, selectedCategory, selectedUrgency]);

  if (!isHydrated || userLoading || requestsLoading || !userProfile) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-slate-600">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-12 text-white">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
              Explore / Feed
            </p>
            <h1 className="mb-3 text-4xl font-bold">
              Browse help requests with filterable community context.
            </h1>
            <p className="text-lg text-slate-300">
              Filter by category, urgency, skills, and location to surface the best matches.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          {/* Filters Sidebar */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 h-fit">
            <h2 className="mb-6 text-lg font-semibold text-slate-900">
              Refine the feed
            </h2>

            {/* Category Filter */}
            <div className="mb-8">
              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Category
              </h3>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Urgency Filter */}
            <div className="mb-8">
              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Urgency
              </h3>
              <select
                value={selectedUrgency}
                onChange={(e) => setSelectedUrgency(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900"
              >
                {URGENCY_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level === 'all' ? 'All urgency levels' : level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Skills Display */}
            <div className="mb-8">
              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Skills
              </h3>
              <div className="space-y-2 text-sm">
                {userProfile.skills.map((skill) => (
                  <div key={skill} className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-teal-500 mr-2"></div>
                    <span className="text-slate-700">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location Display */}
            <div>
              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Location
              </h3>
              <p className="text-sm text-slate-600">{userProfile.location}</p>
            </div>
          </div>

          {/* Main Feed */}
          <div className="space-y-6 lg:col-span-3">
            {/* Results Count */}
            <div className="flex items-center justify-between rounded-lg bg-white p-4 border border-slate-200">
              <p className="text-sm font-medium text-slate-900">
                Showing {filteredRequests.length} of {requests.length} requests
              </p>
              {(selectedCategory !== 'all' || selectedUrgency !== 'all') && (
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedUrgency('all');
                  }}
                  className="text-sm text-teal-600 hover:text-teal-700"
                >
                  Clear filters
                </button>
              )}
            </div>

            {/* Request Cards */}
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <RequestCard key={request.id} request={request} />
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
                <MessageCircle className="mx-auto mb-4 h-12 w-12 text-slate-400" />
                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  No requests found
                </h3>
                <p className="text-slate-600">
                  Try adjusting your filters to find more help requests.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
