import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ArrowLeft } from "lucide-react";



const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(name, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-slate-950">
        <Link to={"/"} className="text-lg text-white flex items-center gap-1"> <ArrowLeft size={20} /> Back to home</Link>
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 p-8 rounded-xl w-full max-w-sm border border-slate-800"
      >
        <h1 className="text-2xl font-bold text-white mb-1">Devil.ai</h1>
        <p className="text-slate-400 text-sm mb-6">Create your account</p>

        {error && (
          <p className="text-red-400 text-sm mb-4 bg-red-950/50 p-2 rounded">
            {error}
          </p>
        )}

        <label className="text-slate-300 text-sm">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-4 mt-1 p-2 rounded bg-slate-800 text-white outline-none"
          required
        />

        <label className="text-slate-300 text-sm">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 mt-1 p-2 rounded bg-slate-800 text-white outline-none"
          required
        />

        <label className="text-slate-300 text-sm">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 mt-1 p-2 rounded bg-slate-800 text-white outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded font-medium"
        >
          Register
        </button>

        <p className="text-slate-400 text-sm mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-400">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;