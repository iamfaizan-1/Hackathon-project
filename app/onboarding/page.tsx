'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

type UserRole = 'need-help' | 'can-help' | 'both';

const DEMO_USERS = [
  {
    id: 'user-1',
    name: 'Ayesha Khan',
    role: 'both',
    skills: ['Figma', 'UI/UX', 'HTML/CSS', 'Career Guidance'],
    avatar: 'AK',
  },
  {
    id: 'user-2',
    name: 'Hassan Ali',
    role: 'can-help',
    skills: ['JavaScript', 'React', 'Git/GitHub'],
    avatar: 'HA',
  },
  {
    id: 'user-3',
    name: 'Sara Noor',
    role: 'need-help',
    skills: ['Python', 'Data Analysis'],
    avatar: 'SN',
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<'user' | 'role' | 'skills'>('user');
  const [selectedUser, setSelectedUser] = useState<string>('user-1');
  const [selectedRole, setSelectedRole] = useState<UserRole>('both');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'Figma',
    'UI/UX',
    'HTML/CSS',
    'Career Guidance',
  ]);
  const [customSkill, setCustomSkill] = useState('');

  const currentUser = DEMO_USERS.find((u) => u.id === selectedUser);

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const handleAddCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill)) {
      setSelectedSkills((prev) => [...prev, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  const handleComplete = () => {
    // Save to localStorage
    const userProfile = {
      id: selectedUser,
      name: currentUser?.name,
      email: `${selectedUser}@helpub.ai`,
      role: selectedRole,
      location: 'Karachi',
      skills: selectedSkills,
      bio: 'Community member passionate about helping others grow.',
      trustScore: 100,
      contributions: 0,
      badges: [],
      avatar: currentUser?.avatar,
    };

    localStorage.setItem('helplytics_user', JSON.stringify(userProfile));
    localStorage.setItem('helplytics_onboarded', 'true');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-2 text-4xl font-bold text-slate-900">
            Welcome to HelplyticS AI
          </h1>
          <p className="text-lg text-slate-600">
            Find help faster. Become help that matters.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {/* Left: Info Section */}
          <div className="rounded-2xl bg-slate-900 p-8 text-white">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-400">
              Community Access
            </h2>
            <h3 className="mb-6 text-3xl font-bold leading-tight">
              Enter the support network.
            </h3>
            <p className="mb-8 text-slate-400">
              Choose a demo identity, set your role, and jump into a multi-page product flow
              designed for asking, offering, and tracking help with a premium interface.
            </p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex gap-3">
                <span className="text-teal-400">•</span>
                <span>Role-based entry for Need Help, Can Help, or Both</span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-400">•</span>
                <span>Direct path into dashboard, requests, AI Center, and community feed</span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-400">•</span>
                <span>Persistent demo session powered by localStorage</span>
              </li>
            </ul>
          </div>

          {/* Right: Form Section */}
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-wide text-slate-600">
              Login / Signup
            </h2>
            <h3 className="mb-8 text-2xl font-bold text-slate-900">
              Authenticate your community profile
            </h3>

            {step === 'user' && (
              <div>
                <label className="mb-4 block text-sm font-medium text-slate-700">
                  Select demo user
                </label>
                <select
                  value={selectedUser}
                  onChange={(e) => {
                    setSelectedUser(e.target.value);
                    const user = DEMO_USERS.find((u) => u.id === e.target.value);
                    if (user) {
                      setSelectedSkills(user.skills);
                      setSelectedRole(user.role);
                    }
                  }}
                  className="mb-6 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900"
                >
                  {DEMO_USERS.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>

                <label className="mb-4 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  value={`${selectedUser}@helpub.ai`}
                  disabled
                  className="mb-6 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900"
                />

                <label className="mb-4 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  type="password"
                  value="••••••••"
                  disabled
                  className="mb-6 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900"
                />

                <button
                  onClick={() => setStep('role')}
                  className="w-full rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700"
                >
                  Continue to dashboard
                </button>
              </div>
            )}

            {step === 'role' && (
              <div>
                <label className="mb-6 block text-sm font-medium text-slate-700">
                  Role selection
                </label>
                <div className="space-y-3">
                  {[
                    { value: 'need-help', label: 'Need Help' },
                    { value: 'can-help', label: 'Can Help' },
                    { value: 'both', label: 'Both' },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-slate-200 p-4 transition-all hover:border-teal-300"
                      style={{
                        borderColor: selectedRole === option.value ? '#14b8a6' : '',
                        backgroundColor: selectedRole === option.value ? '#f0fdfa' : '',
                      }}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={option.value}
                        checked={selectedRole === option.value}
                        onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                        className="h-4 w-4"
                      />
                      <span className="font-medium text-slate-900">{option.label}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-8 flex gap-4">
                  <button
                    onClick={() => setStep('user')}
                    className="flex-1 rounded-full border-2 border-slate-300 px-6 py-3 font-medium text-slate-700 transition-colors hover:border-slate-400"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep('skills')}
                    className="flex-1 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {step === 'skills' && (
              <div>
                <label className="mb-4 block text-sm font-medium text-slate-700">
                  Skills
                </label>
                <div className="mb-6 flex flex-wrap gap-2">
                  {selectedSkills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => handleSkillToggle(skill)}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 transition-colors hover:border-teal-300"
                    >
                      {skill}
                      <span>×</span>
                    </button>
                  ))}
                </div>

                <div className="mb-4 flex gap-2">
                  <input
                    type="text"
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCustomSkill()}
                    placeholder="Add a skill"
                    className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-500"
                  />
                  <button
                    onClick={handleAddCustomSkill}
                    className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Add
                  </button>
                </div>

                <div className="mt-8 flex gap-4">
                  <button
                    onClick={() => setStep('role')}
                    className="flex-1 rounded-full border-2 border-slate-300 px-6 py-3 font-medium text-slate-700 transition-colors hover:border-slate-400"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleComplete}
                    className="flex-1 rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700"
                  >
                    Complete Setup
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
