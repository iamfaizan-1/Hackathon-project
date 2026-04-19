'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useRequests } from '@/hooks/useRequests';
import { useAIDetection } from '@/hooks/useAIDetection';

const CATEGORIES = [
  'Web Development',
  'Design',
  'Career',
  'Data Science',
  'Development',
  'Community',
];

export default function CreateRequestPage() {
  const router = useRouter();
  const { userProfile, isLoading: userLoading } = useUserProfile();
  const { addRequest } = useRequests();
  const { analyzeRequest } = useAIDetection();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [category, setCategory] = useState('Web Development');
  const [urgency, setUrgency] = useState<'low' | 'medium' | 'high'>('low');
  const [customTag, setCustomTag] = useState('');
  const [showAISuggestions, setShowAISuggestions] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated && !userLoading && !userProfile) {
      router.push('/onboarding');
    }
  }, [isHydrated, userLoading, userProfile, router]);

  const handleAnalyze = () => {
    if (title && description) {
      const suggestions = analyzeRequest(title, description);
      setAiSuggestions(suggestions);
      setShowAISuggestions(true);
    }
  };

  const handleApplyAISuggestions = () => {
    if (aiSuggestions) {
      setCategory(aiSuggestions.suggestedCategory);
      setUrgency(aiSuggestions.detectedUrgency);
      setTags((prev) => [
        ...new Set([...prev, ...aiSuggestions.suggestedTags]),
      ]);
    }
  };

  const handleAddTag = () => {
    if (customTag.trim() && !tags.includes(customTag.trim())) {
      setTags((prev) => [...prev, customTag.trim()]);
      setCustomTag('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags((prev) => prev.filter((t) => t !== tag));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description) {
      alert('Please fill in title and description');
      return;
    }

    const newRequest = addRequest({
      title,
      description,
      category,
      urgency,
      tags: tags.length > 0 ? tags : ['General'],
      requesterName: userProfile?.name || 'Anonymous',
      requesterAvatar: userProfile?.avatar || 'A',
      requesterLocation: userProfile?.location || 'Unknown',
      helpersInterested: 0,
      status: 'open',
    });

    // Increment user contributions
    // This would typically be done through a context or hook update

    router.push(`/request/${newRequest.id}`);
  };

  if (!isHydrated || userLoading || !userProfile) {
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
          <div className="rounded-2xl bg-linear-to-r from-slate-900 to-slate-800 px-8 py-12 text-white">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
              Create Request
            </p>
            <h1 className="mb-3 text-4xl font-bold">
              Turn a rough problem into a clear help request.
            </h1>
            <p className="text-lg text-slate-300">
              Use built-in AI suggestions for category, urgency, tags, and a stronger description rewrite.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form */}
          <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-8 lg:col-span-2">
            {/* Title */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Need review on my JavaScript quiz app before submission"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-500"
              />
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain the challenge, your current progress, deadline, and what kind of help would be useful."
                rows={6}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-500"
              />
            </div>

            {/* Tags */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Tags
              </label>
              <div className="mb-3 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <div
                    key={tag}
                    className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-2 text-sm font-medium text-teal-700"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="font-bold"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                  placeholder="JavaScript, Debugging, Review"
                  className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-900"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Category & Urgency */}
            <div className="mb-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-900">
                  Urgency
                </label>
                <select
                  value={urgency}
                  onChange={(e) =>
                    setUrgency(e.target.value as 'low' | 'medium' | 'high')
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={handleAnalyze}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                <Sparkles className="h-4 w-4" />
                Apply AI suggestions
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700"
              >
                Publish request
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* AI Assistant Panel */}
          <div className="rounded-xl border border-slate-200 bg-white p-8 h-fit">
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              Smart request guidance
            </h3>

            {showAISuggestions && aiSuggestions ? (
              <div className="space-y-6">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase text-slate-600">
                    Suggested category
                  </p>
                  <p className="text-lg font-semibold text-slate-900">
                    {aiSuggestions.suggestedCategory}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase text-slate-600">
                    Detected urgency
                  </p>
                  <div
                    className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                      aiSuggestions.detectedUrgency === 'high'
                        ? 'bg-red-100 text-red-700'
                        : aiSuggestions.detectedUrgency === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {aiSuggestions.detectedUrgency.charAt(0).toUpperCase() +
                      aiSuggestions.detectedUrgency.slice(1)}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase text-slate-600">
                    Suggested tags
                  </p>
                  <p className="text-sm text-slate-600">
                    Add more detail for smarter tags
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleApplyAISuggestions}
                  className="w-full rounded-full bg-teal-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-700"
                >
                  Apply suggestions
                </button>
              </div>
            ) : (
              <div>
                <p className="text-sm text-slate-600">
                  Start describing the challenge to generate a stronger version.
                </p>
                <button
                  type="button"
                  onClick={handleAnalyze}
                  className="mt-4 w-full rounded-full border border-teal-300 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 transition-colors hover:bg-teal-100"
                >
                  Analyze with AI
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
