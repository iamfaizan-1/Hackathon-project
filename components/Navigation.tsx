'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Compass,
  TrendingUp,
  User,
  Plus,
  Bell,
  Zap,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/explore', label: 'Explore', icon: Compass },
  { href: '/leaderboard', label: 'Leaderboard', icon: TrendingUp },
  { href: '/profile', label: 'Profile', icon: User },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <nav className="flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600">
            <Zap className="h-6 w-6 text-white" strokeWidth={2} />
          </div>
          <span className="text-lg font-semibold text-slate-900">
            HelplyticS AI
          </span>
        </Link>

        {/* Center Navigation */}
        <div className="flex gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-teal-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/create"
            className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-700"
          >
            <Plus className="h-4 w-4" />
            Create Request
          </Link>
          <button className="p-2 text-slate-600 hover:text-slate-900">
            <Bell className="h-5 w-5" />
          </button>
        </div>
      </nav>
    </header>
  );
}
