import { Link } from "react-router-dom";
import { ArrowLeft, Home, ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f9fd] px-6">
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-lg text-center">
        {/* Icon */}
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#dce7f8] bg-white shadow-sm">
          <ShieldAlert size={30} className="text-[#3978dc]" />
        </div>

        {/* 404 */}
        <h1 className="text-8xl font-bold tracking-tighter text-[#143e9c] sm:text-9xl">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#102b59] sm:text-3xl">
          Looks like you've lost your way.
        </h2>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-slate-500">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you somewhere safe.
        </p>

        {/* Back to home */}
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-linear-to-b from-[#4f8cff] to-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20"
        >
          <Home size={16} />
          Back to home
          <ArrowLeft size={15} className="rotate-180" />
        </Link>

        <p className="mt-12 text-xs font-medium tracking-wide text-slate-400">
          DEVIL.AI <span className="mx-1">·</span> SEE THROUGH DECEPTION
        </p>
      </div>
    </main>
  );
}