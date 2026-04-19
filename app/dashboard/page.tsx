'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  TrendingUp,
  MessageSquare,
  Award,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useRequests, HelpRequest } from '@/hooks/useRequests';

interface StatCard {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { userProfile, isLoading: userLoading } = useUserProfile();
  const { requests, isLoading: requestsLoading } = useRequests();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated && !userLoading && !userProfile) {
      router.push('/onboarding');
    }
  }, [isHydrated, userLoading, userProfile, router]);

  if (!isHydrated || userLoading || requestsLoading || !userProfile) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-slate-600">Loading...</div>
      </div>
    );
  }

  const openRequests = requests.filter((r: HelpRequest) => r.status === 'open').length;
  const solvedRequests = requests.filter((r: HelpRequest) => r.status === 'solved').length;

  const stats: StatCard[] = [
    {
      title: 'Total Requests',
      value: requests.length,
      icon: <MessageSquare className="h-5 w-5" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Contributions',
      value: userProfile.contributions,
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50',
    },
    {
      title: 'Trust Score',
      value: `${userProfile.trustScore}%`,
      icon: <Award className="h-5 w-5" />,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="rounded-2xl bg-linear-to-r from-slate-900 to-slate-800 px-8 py-12 text-white">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
              Welcome back
            </p>
            <h1 className="mb-2 text-4xl font-bold">
              {userProfile.name}
            </h1>
            <p className="text-lg text-slate-300">
              {userProfile.role === 'both'
                ? 'Both • '
                : userProfile.role === 'need-help'
                  ? 'Need Help • '
                  : 'Can Help • '}
              {userProfile.location}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {stats.map((stat, index) => (
            <div key={index} className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="mb-2 text-sm font-medium text-slate-600">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-slate-900">
                    {stat.value}
                  </p>
                </div>
                <div className={`rounded-lg ${stat.bgColor} p-3 ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mb-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              Community Activity
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Open Requests</span>
                <span className="text-2xl font-bold text-slate-900">
                  {openRequests}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Solved Requests</span>
                <span className="text-2xl font-bold text-slate-900">
                  {solvedRequests}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">In Progress</span>
                <span className="text-2xl font-bold text-slate-900">
                  {requests.filter((r: HelpRequest) => r.status === 'in-progress').length}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              Your Profile
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-600">Skills</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {userProfile.skills.slice(0, 3).map((skill: string) => (
                    <span
                      key={skill}
                      className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-700"
                    >
                      {skill}
                    </span>
                  ))}
                  {userProfile.skills.length > 3 && (
                    <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                      +{userProfile.skills.length - 3}
                    </span>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-600">Badges</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {userProfile.badges.map((badge: string) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700"
                    >
                      <Award className="h-3 w-3" />
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="mb-6 text-lg font-semibold text-slate-900">
            Quick Actions
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href="/create"
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition-all hover:border-teal-300 hover:bg-teal-50"
            >
              <div className="flex items-center gap-3">
                <Zap className="h-5 w-5 text-teal-600" />
                <span className="font-medium text-slate-900">
                  Create New Request
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </a>
            <a
              href="/explore"
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition-all hover:border-teal-300 hover:bg-teal-50"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-teal-600" />
                <span className="font-medium text-slate-900">
                  Browse Requests
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
