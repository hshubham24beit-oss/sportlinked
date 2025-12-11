import { useState } from "react";
import { Link } from "react-router-dom";
import * as api from "../services/api.js";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await api.forgotPassword({ email });
      setStatus("Reset link sent if the account exists.");
    } catch (err) {
      setStatus(err?.response?.data?.message || "Unable to send reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface">
      <div className="w-full max-w-md rounded-2xl border border-surface-border bg-surface-subtle p-8 shadow-card">
        <p className="text-xs uppercase tracking-wide text-brand-light">Reset</p>
        <h1 className="text-2xl font-bold text-white">Forgot password</h1>
        <p className="text-sm text-gray-400">
          Enter your email to receive a recovery link.
        </p>
        <form className="mt-6 space-y-4" onSubmit={submit}>
          <label className="block">
            <span className="text-sm text-gray-300">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-surface-border bg-surface px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-brand focus:outline-none"
              required
            />
          </label>
          {status && <p className="text-sm text-brand-light">{status}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-surface hover:bg-brand-light disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send reset link"}
          </button>
          <div className="text-right text-sm text-gray-400">
            <Link to="/login" className="hover:text-brand">
              Back to login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

