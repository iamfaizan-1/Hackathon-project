'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Award, Mail, MapPin, Plus, X } from 'lucide-react';
import { useUserProfile } from '@/hooks/useUserProfile';

export default function ProfilePage() {
  const router = useRouter();
  const { userProfile, isLoading: userLoading, updateProfile, updateSkills } =
    useUserProfile();
  const [isEditing, setIsEditing] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [editName, setEditName] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editSkills, setEditSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated && !userLoading && !userProfile) {
      router.push('/onboarding');
    }
  }, [isHydrated, userLoading, userProfile, router]);

  useEffect(() => {
    if (userProfile) {
      setEditName(userProfile.name);
      setEditLocation(userProfile.location);
      setEditSkills(userProfile.skills);
    }
  }, [userProfile]);

  const handleSaveProfile = () => {
    if (userProfile) {
      updateProfile({
        name: editName,
        location: editLocation,
      });
      updateSkills(editSkills);
      setIsEditing(false);
    }
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !editSkills.includes(newSkill.trim())) {
      setEditSkills([...editSkills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setEditSkills(editSkills.filter((s) => s !== skill));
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
      <div className="mx-auto max-w-5xl">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-12 text-white">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-400">
              Profile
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

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left: Public Profile */}
          <div className="rounded-xl border border-slate-200 bg-white p-8 lg:col-span-2">
            <h2 className="mb-8 text-sm font-semibold uppercase tracking-wide text-slate-600">
              Public Profile
            </h2>

            {/* Skills Section */}
            <div className="mb-8 border-b border-slate-200 pb-8">
              <h3 className="mb-4 text-2xl font-bold text-slate-900">
                Skills and reputation
              </h3>

              <div className="mb-6 space-y-4">
                <div>
                  <p className="mb-2 text-sm font-medium text-slate-700">
                    Trust score
                  </p>
                  <p className="text-3xl font-bold text-slate-900">
                    {userProfile.trustScore}%
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium text-slate-700">
                    Contributions
                  </p>
                  <p className="text-3xl font-bold text-slate-900">
                    {userProfile.contributions}
                  </p>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <p className="mb-3 font-medium text-slate-900">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {userProfile.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-block rounded-full bg-teal-100 px-4 py-2 text-sm font-medium text-teal-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Badges */}
              {userProfile.badges.length > 0 && (
                <div>
                  <p className="mb-3 font-medium text-slate-900">Badges</p>
                  <div className="flex flex-wrap gap-2">
                    {userProfile.badges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-700"
                      >
                        <Award className="h-4 w-4" />
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bio Section */}
            <div>
              <h3 className="mb-4 text-xl font-bold text-slate-900">
                About
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {userProfile.bio}
              </p>
            </div>
          </div>

          {/* Right: Edit Profile */}
          <div className="rounded-xl border border-slate-200 bg-white p-8 h-fit">
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-wide text-slate-600">
              Edit Profile
            </h2>
            <h3 className="mb-6 text-2xl font-bold text-slate-900">
              Update your identity
            </h3>

            {isEditing ? (
              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Name
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Location
                  </label>
                  <input
                    type="text"
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900"
                  />
                </div>

                {/* Skills */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Skills
                  </label>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {editSkills.map((skill) => (
                      <div
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-sm font-medium text-teal-700"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="hover:text-teal-900"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) =>
                        e.key === 'Enter' && handleAddSkill()
                      }
                      placeholder="Add a skill"
                      className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-slate-900"
                    />
                    <button
                      type="button"
                      onClick={handleAddSkill}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-slate-700 hover:bg-slate-50"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 border-t border-slate-200 pt-6">
                  <button
                    onClick={handleSaveProfile}
                    className="w-full rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700"
                  >
                    Save profile
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="w-full rounded-full border border-slate-300 px-6 py-3 font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-600">Name</p>
                  <p className="font-medium text-slate-900">{userProfile.name}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Location</p>
                  <p className="font-medium text-slate-900">
                    {userProfile.location}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Email</p>
                  <p className="font-medium text-slate-900">
                    {userProfile.email}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Role</p>
                  <p className="font-medium text-slate-900 capitalize">
                    {userProfile.role.replace('-', ' ')}
                  </p>
                </div>

                <button
                  onClick={() => setIsEditing(true)}
                  className="w-full rounded-full bg-teal-600 px-6 py-3 font-medium text-white transition-colors hover:bg-teal-700"
                >
                  Edit profile
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
