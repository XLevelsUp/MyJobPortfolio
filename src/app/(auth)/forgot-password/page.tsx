import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MailX } from 'lucide-react';

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-center">
        <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
          <MailX className="w-7 h-7 text-slate-500" />
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900">
          Reset your password
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed">
          Password reset is coming soon. In the meantime, sign in with
          Google or contact support if you&apos;re locked out.
        </p>
      </div>

      <Button asChild className="w-full h-11 bg-slate-900 hover:bg-slate-800 text-white">
        <Link href="/login">Back to sign in</Link>
      </Button>
    </div>
  );
}
