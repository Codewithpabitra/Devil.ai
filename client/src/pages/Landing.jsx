import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  Fingerprint,
  History,
  Menu,
  X,
  ArrowRight,
  ChevronRight,
  ArrowBigDown,
  ArrowDown,
  Play,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

import logo from "../../public/favicon.png"
import ThreatShowcase from "../components/ThreatShowcase";
import Features from "../components/Features";
import Footer from "../components/Footer";

const verdicts = [
  { text: "ANALYZING FRAME 04/12...", color: "text-slate-400" },
  { text: "CONFIDENCE: 97.3%", color: "text-violet-400" },
  { text: "VERDICT: REAL", color: "text-emerald-400" },
  { text: "SCANNING NEXT FILE...", color: "text-slate-400" },
  { text: "CONFIDENCE: 92.1%", color: "text-red-400" },
  { text: "VERDICT: DEEPFAKE DETECTED", color: "text-red-400" },
];

const MacWindow = ({ title, children }) => (
  <div className="rounded-xl overflow-hidden shadow-lg shadow-black/20">
    <div className="flex items-center gap-2 px-4 py-3">
      <span className="w-3 h-3 rounded-full bg-red-500" />
      <span className="w-3 h-3 rounded-full bg-yellow-400" />
      <span className="w-3 h-3 rounded-full bg-green-500" />
      <span className="ml-3 text-xs font-mono text-slate-500">{title}</span>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const Landing = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [verdictIndex, setVerdictIndex] = useState(0);

  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    const interval = setInterval(() => {
      setVerdictIndex((i) => (i + 1) % verdicts.length);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen text-zinc-800 font-[Inter] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-mono-custom { font-family: 'JetBrains Mono', monospace; }

        @keyframes scanSweep {
          0%, 100% { left: 2%; }
          50% { left: 96%; }
        }

        .scan-beam { animation: scanSweep 3.2s ease-in-out infinite; }

        @keyframes softPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        .pulse-dot { animation: softPulse 2s ease-in-out infinite; }
      `}</style>

      <div className="bg-linear-to-b from-[#02050d] via-[#143e9c] to-[#ffff]">
        {/* NAV */}
        <nav className="sticky top-0 z-50 backdrop-blur-md  border-b border-gray-800">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="text-neutral-100 text-lg flex justify-center items-center gap-2">
              <img src={logo} className=" w-6 h-6 sm:w-7 sm:h-7 rounded-lg" />
              Devil.ai
            </div>

            <div className="hidden md:flex items-center gap-5 text-sm text-slate-300">
              <a href="/docs" className="hover:text-white transition">
                Docs
              </a>
              <a href="#features" className="hover:text-white transition">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-white transition">
                How it works
              </a>
              <a href="#security" className="hover:text-white transition">
                Security
              </a>
            </div>

            {/* DESKTOP AUTH BUTTONS */}
            <div className="hidden md:flex items-center gap-3">
              {!loading &&
                (isAuthenticated ? (
                  <Link
                    to="/dashboard"
                    className="text-sm font-medium px-4 py-2 rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 text-white hover:from-[#4f8cff] hover:to-blue-500 transition-colors duration-300 flex justify-center items-center gap-1"
                  >
                    Dashboard
                    <ArrowRight size={16} />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="text-sm text-white transition"
                    >
                      Log in
                    </Link>

                    <Link
                      to="/register"
                      className="text-sm font-medium px-4 py-2 rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 text-white hover:from-[#4f8cff] hover:to-blue-500 transition-colors duration-300"
                    >
                      Start for free
                    </Link>
                  </>
                ))}
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              className="md:hidden text-slate-300"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* MOBILE MENU */}
          {menuOpen && (
            <div className="md:hidden px-6 pb-4 flex flex-col gap-3 border-t border-[#241D35] pt-4">
              <a
                href="#features"
                onClick={closeMenu}
                className="text-sm text-slate-300 hover:text-white transition"
              >
                Features
              </a>

              <a
                href="#how-it-works"
                onClick={closeMenu}
                className="text-sm text-slate-300 hover:text-white transition"
              >
                How it works
              </a>

              {!loading &&
                (isAuthenticated ? (
                  <Link
                    to="/dashboard"
                    onClick={closeMenu}
                    className="text-sm font-medium px-4 py-2 rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 text-white hover:from-[#4f8cff] hover:to-blue-500 transition-colors duration-300 flex justify-center items-center gap-1"
                  >
                    Dashboard
                    <ArrowRight size={16} />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={closeMenu}
                      className="text-sm text-slate-300 hover:text-white transition"
                    >
                      Log in
                    </Link>

                    <Link
                      to="/register"
                      onClick={closeMenu}
                      className="text-sm font-medium px-4 py-2 rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 text-white hover:from-[#4f8cff] hover:to-blue-500 transition-colors duration-300 flex justify-start items-center gap-2 "
                    >
                      Started for free <ArrowRight size={16} />
                    </Link>
                  </>
                ))}
            </div>
          )}
        </nav>

        {/* HERO */}
        <section className="max-w-6xl mx-auto px-6 pt-16 md:pt-24 pb-16 text-center flex flex-col justify-center items-center">
          <div className="relative w-fit max-w-full p-px rounded-full mb-8 mx-auto overflow-hidden">
            {/* Single travelling light */}
            <div className="absolute inset-0 rounded-full animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_240deg,#60a5fa_275deg,#93c5fd_295deg,#ffffff_310deg,transparent_330deg)]" />

            {/* Badge */}
            <div className="relative flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2c3954]">
              <span className="text-neutral-300 text-[10px] sm:text-sm whitespace-nowrap">
                Deepfake detection & file encryption <span className="text-neutral-500">|</span>
              </span>

              <a
                href="https://github.com/Codewithpabitra/Devil.ai"
                className="flex shrink-0 items-center gap-0.5 text-neutral-50 text-[10px] sm:text-sm font-medium underline"
              >
                Github
                <ChevronRight size={14} />
              </a>
            </div>
          </div>

          <h1 className=" text-4xl sm:text-5xl md:text-6xl font-bold max-w-3xl mx-auto text-[#85a6ef]">
            <span className="text-neutral-100 ">Not every devil</span>
            <br />
            is out to get you.
          </h1>

          <p className="mt-6 text-base md:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
            Devil.ai protects you from the other devils — the deepfakes, the
            doctored evidence, the stolen faces. Upload, scan, know for sure.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            {!loading && (
              <Link
                to={isAuthenticated ? "/dashboard" : "/register"}
                className="text-sm font-medium px-4 py-2 rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 text-white hover:from-[#4f8cff] hover:to-blue-500 transition-colors duration-300 flex justify-center items-center gap-1 "
              >
                {isAuthenticated ? "Go to Dashboard" : "Get Started Free"}
                <ArrowRight size={15} />
              </Link>
            )}

            <a
              href="#features"
              className="text-sm font-medium px-4 py-2 rounded-lg bg-neutral-300 text-black flex justify-center items-center gap-1 "
            >
              See a live scan <Play size={15} fill="" />
            </a>
          </div>

          {/* SIGNATURE: VERDICT SCANNER */}
          {/* <div id="scanner" className="mt-16 max-w-2xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden border border-[#241D35] h-56 flex">
            <div className="w-1/2 h-full bg-linear-to-br from-[#3B0A14] to-[#1A0509] flex flex-col items-center justify-center gap-2">
              <span className="font-mono-custom text-[11px] tracking-widest text-red-400/70 uppercase">
                Them
              </span>
              <span className="font-display text-lg font-semibold text-red-300">
                Deepfakes
              </span>
            </div>

            <div className="w-1/2 h-full bg-linear-to-bl from-[#1E1033] to-[#0B0715] flex flex-col items-center justify-center gap-2">
              <span className="font-mono-custom text-[11px] tracking-widest text-violet-400/70 uppercase">
                Us
              </span>
              <span className="font-display text-lg font-semibold text-violet-300">
                Devil.ai
              </span>
            </div>

            <div className="scan-beam absolute top-0 h-full w-0.5 bg-white shadow-[0_0_20px_4px_rgba(255,255,255,0.4)]" />

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#08070C]/90 border border-[#241D35]">
              <span
                className={`font-mono-custom text-xs ${verdicts[verdictIndex].color}`}
              >
                {verdicts[verdictIndex].text}
              </span>
            </div>
          </div>
        </div> */}

          {/* TRUST BAR */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {[
              "Journalists",
              "Creators",
              "Newsrooms",
              "Fintech KYC",
              "Everyday users",
            ].map((p) => (
              <span
                key={p}
                className="font-mono-custom text-sm sm:text-lg px-3 py-1.5 rounded-full "
              >
                {p}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* DASHBOARD MOCKUP */}
      <ThreatShowcase />

      {/* FEATURES */}
      <Features />

      {/* RESULT CARD MOCKUP */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              A verdict you can actually read
            </h2>

            <p className="text-slate-400 leading-relaxed">
              No jargon, no black box. Just a result, a confidence score, and
              a fingerprint you can verify later — on your terms.
            </p>
          </div>

          <MacWindow title="devil.ai/result">
            <p className="text-xs text-slate-700 mb-1">Prediction</p>

            <p className="text-2xl font-display font-bold text-red-500 mb-4">
              Deepfake Detected
            </p>

            <p className="text-xs text-slate-700 mb-1">Confidence Score</p>

            <p className="text-lg font-mono-custom text-slate-700 mb-4 font-medium">
              92.35%
            </p>

            <div className="flex justify-between text-xs font-mono-custom text-slate-500 border-t border-[#312942] pt-3">
              <span>SHA-256</span>
              <span className="truncate max-w-35">a3f5c1de7b2c...</span>
            </div>
          </MacWindow>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
          How it works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { n: "01", t: "Upload", d: "Drop in an image, no signup drama." },
            { n: "02", t: "Scan", d: "The model checks it in seconds." },
            { n: "03", t: "Know", d: "Get a verdict, a score, a fingerprint." },
          ].map((s) => (
            <div key={s.n} className="text-center md:text-left">
              <span className="font-mono-custom text-sm sm:text-lg font-medium text-[#3181ff] ">
                {s.n}
              </span>

              <h3 className="font-display font-semibold text-lg mt-2 mb-1">
                {s.t}
              </h3>

              <p className="text-sm text-slate-400">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-4xl mx-auto px-6 py-15 text-center flex flex-col justify-center items-center ">
        <h2 className="font-display text-xl sm:text-2xl md:text-4xl font-bold mb-4">
          Stop trusting your eyes.
          <br />
          Start trusting the scan.
        </h2>

        {!loading && (
          <Link
            to={isAuthenticated ? "/dashboard" : "/register"}
            className="text-sm font-medium px-4 py-2.5 rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 text-white hover:from-[#4f8cff] hover:to-blue-500 transition-colors duration-300 flex justify-center items-center w-fit gap-1  "
          >
            {isAuthenticated ? "Go to Dashboard" : "Create free account"}
            <ArrowRight size={15} />
          </Link>
        )}
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default Landing;