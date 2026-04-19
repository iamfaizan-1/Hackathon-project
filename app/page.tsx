'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Zap, TrendingUp, Users, Award } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const [userLoaded, setUserLoaded] = useState(false);

  useEffect(() => {
    const hasOnboarded = localStorage.getItem('helplytics_onboarded');
    setUserLoaded(true);
    if (hasOnboarded) {
      router.push('/dashboard');
    }
  }, [router]);

  if (!userLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-slate-600">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-slate-50 to-teal-50">
      {/* Hero Section */}
      <div className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2">
            <Zap className="h-4 w-4 text-teal-600" />
            <span className="text-sm font-medium text-teal-700">
              Community-powered support network
            </span>
          </div>

          <h1 className="mb-6 text-6xl font-bold tracking-tight text-slate-900">
            Find help faster.
            <br />
            <span className="text-teal-600">Become help that matters.</span>
          </h1>

          <p className="mb-8 text-xl text-slate-600">
            HelplyticS AI is a community support platform where students, mentors, and
            builders help each other grow. Ask for help, offer expertise, and track real
            impact with trust scores, contribution signals, and AI-powered insights.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/onboarding"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-8 py-4 font-medium text-white transition-colors hover:bg-teal-700"
            >
              Open product demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => router.push('/dashboard')}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-300 px-8 py-4 font-medium text-slate-900 transition-colors hover:border-slate-400"
            >
              Continue to dashboard
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="border-y border-slate-200 bg-white px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <p className="mb-2 text-4xl font-bold text-slate-900">384+</p>
              <p className="text-slate-600">Students, mentors, and helpers in the loop.</p>
            </div>
            <div className="text-center">
              <p className="mb-2 text-4xl font-bold text-slate-900">72+</p>
              <p className="text-slate-600">Support posts across learning journeys.</p>
            </div>
            <div className="text-center">
              <p className="mb-2 text-4xl font-bold text-slate-900">69+</p>
              <p className="text-slate-600">Problems resolved through community action.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-4xl font-bold text-slate-900">
            How it works
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900">
                Ask for help clearly
              </h3>
              <p className="text-slate-600">
                Create structured requests with category, urgency, AI suggestions, and tags that attract the right people.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900">
                Discover the right people
              </h3>
              <p className="text-slate-600">
                Browse filterable help requests, see helper profiles with skills and trust scores, and match based on expertise.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900">
                Track real contribution
              </h3>
              <p className="text-slate-600">
                Earn trust scores, contribution badges, and visible rankings as you help others. Recognition fuels momentum.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="border-y border-slate-200 bg-slate-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold">
            Ready to join the community?
          </h2>
          <p className="mb-8 text-lg text-slate-300">
            Try the interactive demo to see dashboards, leaderboards, messaging, and AI-driven request creation.
          </p>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-8 py-4 font-medium text-white transition-colors hover:bg-teal-700"
          >
            Start the demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold text-slate-900">HelplyticS AI</span>
            </div>
            <p className="text-sm text-slate-600">
              Built as a premium, multi-page community support product.
            </p>
          </div>
          <div className="border-t border-slate-200 pt-8 text-center text-sm text-slate-600">
            <p>HelplyticS AI is built as a premium-feel, multi-page community support product using HTML, CSS, JavaScript, and localStorage.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
