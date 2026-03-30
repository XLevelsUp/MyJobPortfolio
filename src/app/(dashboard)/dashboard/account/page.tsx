'use client';

import { useAuth } from '@/hooks/use-auth';
import { UserAvatar } from '@/components/shared/user-avatar';

export default function AccountPage() {
  const { user } = useAuth();

  return (
    <div className="p-6 lg:p-8">
      <div className="max-w-lg space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Account</h1>
          <p className="text-slate-500 mt-1">Manage your account details</p>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white shadow-sm p-6 space-y-6">
          {/* Profile */}
          <div className="flex items-center gap-4">
            <UserAvatar
              name={user?.name ?? 'User'}
              image={user?.image}
              className="h-20 w-20"
            />
            <div className="min-w-0">
              <p className="text-xl font-semibold text-slate-900 truncate">
                {user?.name ?? '—'}
              </p>
              <p className="text-slate-500 truncate">{user?.email ?? '—'}</p>
            </div>
          </div>

          {/* Coming soon notice */}
          <div className="rounded-lg bg-amber-50 border border-amber-200 p-4">
            <p className="text-sm font-medium text-amber-800">
              Account settings coming soon
            </p>
            <p className="text-sm text-amber-700 mt-1">
              Profile editing, password change, and notification preferences
              will be available in a future update.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
