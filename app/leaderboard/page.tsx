'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Award, Medal, Trophy } from 'lucide-react';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { useUserProfile } from '@/hooks/useUserProfile';

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-xl">
        🥇
      </div>
    );
  }
  if (rank === 2) {
    return (
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-xl">
        🥈
      </div>
    );
  }
  if (rank === 3) {
    return (
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-xl">
        🥉
      </div>
    );
  }
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 font-semibold text-slate-700">
      #{rank}
    </div>
  );
}

export default function LeaderboardPage() {
  const router = useRouter();
  const { userProfile, isLoading: userLoading } = useUserProfile();
  const { leaderboard, isLoading: leaderboardLoading } = useLeaderboard();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated && !userLoading && !userProfile) {
      router.push('/onboarding');
    }
  }, [isHydrated, userLoading, userProfile, router]);

  if (!isHydrated || userLoading || leaderboardLoading || !userProfile) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-slate-600">Loading...</div>
      </div>
    );
  }

  const topHelpers = leaderboard.slice(0, 10);
  const userRank = leaderboard.find((entry) => entry.id === userProfile.id);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-12 text-white">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
              Leaderboard
            </p>
            <h1 className="mb-3 text-4xl font-bold">
              Recognize the people who keep the community moving.
            </h1>
            <p className="text-lg text-slate-300">
              Trust score, contribution count, and badges create visible momentum for reliable helpers.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Top Helpers */}
          <div className="rounded-xl border border-slate-200 bg-white p-8 lg:col-span-2">
            <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-slate-900">
              <Trophy className="h-6 w-6 text-amber-600" />
              Rankings
            </h2>

            <div className="space-y-4">
              {topHelpers.map((helper) => (
                <div
                  key={helper.id}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4 transition-all hover:border-teal-300 hover:bg-teal-50"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <RankBadge rank={helper.rank} />
                      <div className="flex-1">
                        <div className="mb-1 flex items-center gap-2">
                          <h3 className="font-semibold text-slate-900">
                            #{helper.rank} {helper.name}
                          </h3>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">
                          {helper.skills.join(', ')}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {helper.badges.map((badge) => (
                            <span
                              key={badge}
                              className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-slate-900">
                        {helper.trustScore}%
                      </p>
                      <p className="text-sm text-slate-600">
                        {helper.contributions} contributions
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Badge System */}
          <div className="rounded-xl border border-slate-200 bg-white p-8 h-fit">
            <h2 className="mb-6 flex items-center gap-3 text-xl font-bold text-slate-900">
              <Award className="h-6 w-6 text-amber-600" />
              Trust and achievement
            </h2>

            <div className="space-y-6">
              {/* User's Current Rank */}
              {userRank && (
                <div className="rounded-lg border-2 border-teal-200 bg-teal-50 p-4">
                  <p className="text-xs font-semibold uppercase text-teal-600 mb-2">
                    Your Rank
                  </p>
                  <p className="text-3xl font-bold text-slate-900">
                    #{userRank.rank}
                  </p>
                  <p className="text-sm text-slate-600 mt-2">
                    {userRank.contributions} contributions
                  </p>
                  <p className="text-sm text-slate-600">
                    {userRank.trustScore}% trust
                  </p>
                </div>
              )}

              {/* Badge Examples */}
              <div>
                <p className="mb-3 text-xs font-semibold uppercase text-slate-600">
                  Badge System
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                      Code Rescuer
                    </span>
                    <span className="text-slate-600">20+ solves</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-700">
                      Fast Responder
                    </span>
                    <span className="text-slate-600">Avg. &lt;1h</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700">
                      Top Mentor
                    </span>
                    <span className="text-slate-600">100% rating</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                      Design Ally
                    </span>
                    <span className="text-slate-600">15+ reviews</span>
                  </div>
                </div>
              </div>

              {/* Trust Score Info */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase text-slate-600">
                  Trust Score Factors
                </p>
                <ul className="space-y-1 text-xs text-slate-600">
                  <li>• Contributions solved</li>
                  <li>• Helper ratings received</li>
                  <li>• Request completion rate</li>
                  <li>• Community engagement</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
