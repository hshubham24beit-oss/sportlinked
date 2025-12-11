import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Login to SportsLinked" subtitle="Rejoin the feed, reels, and tournaments.">
      <form className="space-y-4" onSubmit={onSubmit}>
        <Input
          label="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <Input
          label="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-surface hover:bg-brand-light disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
        <div className="flex items-center justify-between text-sm text-gray-400">
          <Link to="/forgot-password" className="hover:text-brand">
            Forgot password?
          </Link>
          <Link to="/signup" className="hover:text-brand">
            Create account
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}

function AuthShell({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface">
      <div className="w-full max-w-md rounded-2xl border border-surface-border bg-surface-subtle p-8 shadow-card">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wide text-brand-light">SportsLinked</p>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          <p className="text-sm text-gray-400">{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  );
}

function Input({ label, ...rest }) {
  return (
    <label className="block">
      <span className="text-sm text-gray-300">{label}</span>
      <input
        {...rest}
        className="mt-1 w-full rounded-lg border border-surface-border bg-surface px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-brand focus:outline-none"
      />
    </label>
  );
}

