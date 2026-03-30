import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';

const features = [
  'Build a stunning portfolio in minutes',
  'Multiple professional templates included',
  'Custom domain and one-click publish',
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel — desktop only */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 to-slate-800 flex-col justify-between p-12">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-16">
            <div className="w-8 h-8 bg-emerald-500 rounded-md flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm select-none">P</span>
            </div>
            <span className="text-white font-bold text-xl tracking-tight">
              PortfolioHub
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-bold text-white leading-tight mb-4">
            Your portfolio,
            <br />
            <span className="text-emerald-400">your story.</span>
          </h1>
          <p className="text-slate-400 text-lg mb-12 leading-relaxed">
            Join thousands of professionals who&apos;ve landed their dream jobs
            with PortfolioHub.
          </p>

          {/* Feature list */}
          <ul className="space-y-4">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <Check className="w-3 h-3 text-emerald-400" strokeWidth={2.5} />
                </div>
                <span className="text-slate-300 text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Copyright */}
        <p className="text-slate-600 text-sm">
          © {new Date().getFullYear()} PortfolioHub. All rights reserved.
        </p>
      </div>

      {/* Right panel — form area */}
      <div className="flex-1 bg-white flex flex-col min-h-screen">
        {/* Back to home */}
        <div className="p-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
        </div>

        {/* Centered form */}
        <div className="flex-1 flex items-center justify-center px-6 py-8">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  );
}
