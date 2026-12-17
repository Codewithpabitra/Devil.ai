import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ArrowLeft, ShieldCheck, Eye, EyeOff } from "lucide-react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(name, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f9fd] px-5 py-12">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-200/30 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-[120px]" />

      <div className="relative z-10 w-full max-w-md">
        {/* Back to home */}
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-[#143e9c]"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        {/* Register card */}
        <div className="rounded-2xl border border-[#e2eaf7] bg-white p-7 shadow-[0_12px_45px_rgba(35,75,140,0.06)] sm:p-9">
          {/* Brand */}
          <div className="mb-7">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3ff] text-[#3978dc]">
              <ShieldCheck size={23} strokeWidth={1.8} />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-[#102b59]">
              Create your account
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Join Devil.ai and take control of your digital trust.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-lg border border-red-100 bg-red-50 px-3 py-2.5 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#263b5c]">
                Full name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-[#dce5f2] bg-[#fbfcff] px-3.5 py-3 text-sm text-[#102b59] outline-none transition placeholder:text-slate-400 focus:border-[#6b9bea] focus:bg-white focus:ring-3 focus:ring-blue-100"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#263b5c]">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-[#dce5f2] bg-[#fbfcff] px-3.5 py-3 text-sm text-[#102b59] outline-none transition placeholder:text-slate-400 focus:border-[#6b9bea] focus:bg-white focus:ring-3 focus:ring-blue-100"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#263b5c]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full rounded-lg border border-[#dce5f2] bg-[#fbfcff] px-3.5 py-3 pr-11 text-sm text-[#102b59] outline-none transition placeholder:text-slate-400 focus:border-[#6b9bea] focus:bg-white focus:ring-3 focus:ring-blue-100"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex items-center justify-center px-3 text-slate-400 transition hover:text-[#3978dc]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={18} strokeWidth={1.8} />
                  ) : (
                    <Eye size={18} strokeWidth={1.8} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-b from-[#4f8cff] to-blue-600 px-4 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:from-[#4f8cff] hover:to-blue-500 hover:shadow-md hover:shadow-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          {/* Login link */}
          <p className="mt-7 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-[#3978dc] transition hover:text-[#143e9c]"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Devil.ai. Built for a more trustworthy internet.
        </p>
      </div>
    </main>
  );
};

export default Register;