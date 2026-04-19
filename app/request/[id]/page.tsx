'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, MessageSquare, Check } from 'lucide-react';
import { useRequests } from '@/hooks/useRequests';
import { useUserProfile } from '@/hooks/useUserProfile';

function UrgencyBadge({ urgency }: { urgency: string }) {
  const colors = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${colors[urgency as keyof typeof colors]}`}>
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
    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${colors[status as keyof typeof colors]}`}>
      {status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function RequestDetailPage() {
  const router = useRouter();
  const params = useParams();
  const requestId = params.id as string;
  const { requests, isLoading: requestsLoading, updateRequest, markAsSolved } = useRequests();
  const { userProfile, isLoading: userLoading } = useUserProfile();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated && !userLoading && !userProfile) {
      router.push('/onboarding');
    }
  }, [isHydrated, userLoading, userProfile, router]);

  const request = requests.find((r) => r.id === requestId);

  if (!isHydrated || userLoading || requestsLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-slate-600">Loading...</div>
      </div>
    );
  }

  if (!request || !userProfile) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Request not found</h2>
          <p className="text-slate-600 mb-6">The help request you're looking for doesn't exist.</p>
          <button
            onClick={() => router.push('/explore')}
            className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-medium text-white hover:bg-teal-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Explore
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="mx-auto max-w-5xl">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-8 inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        {/* Request Header */}
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-12 text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-400">
            Request Detail
          </p>
          <div className="mb-6 flex flex-wrap gap-3">
            <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-sm font-medium text-teal-700">
              {request.category}
            </span>
            <UrgencyBadge urgency={request.urgency} />
            <StatusBadge status={request.status} />
          </div>
          <h1 className="text-4xl font-bold">{request.title}</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-8 lg:col-span-2">
            {/* Description */}
            <div className="rounded-xl border border-slate-200 bg-white p-8">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                Description
              </h2>
              <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">
                {request.description}
              </p>
            </div>

            {/* Tags */}
            <div className="rounded-xl border border-slate-200 bg-white p-8">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                Tags
              </h2>
              <div className="flex flex-wrap gap-2">
                {request.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* AI Summary Section */}
            <div className="rounded-xl border border-slate-200 bg-white p-8">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                AI Summary
              </h2>
              <div className="rounded-lg bg-slate-50 p-4 text-slate-700">
                <p className="text-sm">
                  {request.category} request with {request.urgency} priority. Requester is looking for help with {request.tags.join(', ')}. Best suited for members with relevant expertise.
                </p>
              </div>
            </div>

            {/* Actions */}
            {request.status !== 'solved' && (
              <div className="flex gap-4">
                {request.status === 'open' ? (
                  <button
                    onClick={() => updateRequest(request.id, { status: 'in-progress' })}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700"
                  >
                    <MessageSquare className="h-4 w-4" />
                    I can help
                  </button>
                ) : (
                  <button
                    onClick={() => markAsSolved(request.id)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700"
                  >
                    <Check className="h-4 w-4" />
                    Mark as solved
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Requester */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="mb-4 text-sm font-semibold uppercase text-slate-600">
                Requester
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-100 font-semibold text-teal-700">
                  {request.requesterAvatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    {request.requesterName}
                  </p>
                  <p className="text-sm text-slate-600">
                    {request.requesterLocation}
                  </p>
                </div>
              </div>
              <button className="w-full rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
                View profile
              </button>
            </div>

            {/* Help Status */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="mb-4 text-sm font-semibold uppercase text-slate-600">
                Help Status
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Interested Helpers</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {request.helpersInterested}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Status</p>
                  <div className="inline-block">
                    <StatusBadge status={request.status} />
                  </div>
                </div>
                {request.resolvedAt && (
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Resolved</p>
                    <p className="text-sm text-slate-900">
                      {new Date(request.resolvedAt).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Time Info */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-sm text-slate-600 mb-1">Posted</p>
              <p className="font-medium text-slate-900">
                {new Date(request.createdAt).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
