'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FolderOpen,
  Settings,
  Menu,
  LogOut,
} from 'lucide-react';

import { AuthGuard } from '@/components/auth/auth-guard';
import { UserAvatar } from '@/components/shared/user-avatar';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/portfolios', label: 'My Portfolios', icon: FolderOpen },
  { href: '/dashboard/account', label: 'Account', icon: Settings },
] as const;

function useActiveNav() {
  const pathname = usePathname();
  return (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const isActive = useActiveNav();

  return (
    <ul className="space-y-1">
      {navItems.map(({ href, label, icon: Icon }) => (
        <li key={href}>
          <Link
            href={href}
            onClick={onNavigate}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-150',
              isActive(href)
                ? 'bg-white shadow-sm text-slate-900 font-medium'
                : 'text-slate-500 hover:text-slate-900 hover:bg-white/60',
            )}
          >
            <Icon className="h-4 w-4 flex-shrink-0" />
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-7 h-7 bg-emerald-500 rounded-md flex items-center justify-center flex-shrink-0">
        <span className="text-white font-bold text-xs select-none">P</span>
      </div>
      <span className="font-bold text-slate-900 tracking-tight text-sm">
        PortfolioHub
      </span>
    </div>
  );
}

function UserSection() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <div className="flex items-center gap-3 p-4 border-t border-slate-200">
      <UserAvatar
        name={user.name ?? 'User'}
        image={user.image}
        className="h-8 w-8 flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-900 truncate">
          {user.name}
        </p>
        <p className="text-xs text-slate-500 truncate">{user.email}</p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={logout}
        className="text-slate-400 hover:text-slate-600 flex-shrink-0 h-8 w-8"
        title="Sign out"
      >
        <LogOut className="h-4 w-4" />
      </Button>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="min-h-screen">
        {/* ── Desktop sidebar ── */}
        <div className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-60 bg-slate-50 border-r border-slate-200 z-40">
          <div className="p-6 border-b border-slate-200">
            <Logo />
          </div>
          <nav className="flex-1 px-3 py-4 overflow-y-auto">
            <NavLinks />
          </nav>
          <UserSection />
        </div>

        {/* ── Mobile top navbar ── */}
        <div className="lg:hidden flex items-center justify-between h-14 px-4 bg-white border-b border-slate-200 sticky top-0 z-40">
          <Logo />
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0 flex flex-col bg-slate-50">
              <SheetHeader className="p-6 border-b border-slate-200">
                <SheetTitle asChild>
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav className="flex-1 px-3 py-4 overflow-y-auto">
                <NavLinks onNavigate={() => setSheetOpen(false)} />
              </nav>
              <UserSection />
            </SheetContent>
          </Sheet>
        </div>

        {/* ── Main content ── */}
        <main className="lg:ml-60 min-h-screen bg-white">{children}</main>
      </div>
    </AuthGuard>
  );
}
