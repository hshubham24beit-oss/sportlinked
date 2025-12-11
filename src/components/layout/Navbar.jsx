import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const navLinks = [
  { to: "/", label: "Feed" },
  { to: "/search", label: "Search" },
  { to: "/create", label: "Create" },
  { to: "/profile", label: "Profile" }
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-light text-lg font-bold text-surface">
            SL
          </span>
          SportsLinked
        </Link>

        <div className="hidden flex-1 items-center justify-center px-6 md:flex">
          <div className="relative w-full max-w-xl">
            <input
              type="search"
              placeholder="Search players, tournaments, teams..."
              className="w-full rounded-full border border-surface-border bg-surface-subtle px-4 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-brand focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === "Enter") navigate(`/search?q=${e.target.value}`);
              }}
            />
            <span className="pointer-events-none absolute right-3 top-2.5 text-xs text-gray-500">
              ⌘K
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-full bg-surface-subtle px-1 py-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-full px-3 py-2 text-sm font-medium transition hover:text-brand ${
                  location.pathname === link.to
                    ? "bg-brand/10 text-brand"
                    : "text-gray-300"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            to="/notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-surface-border bg-surface-subtle text-gray-200"
            title="Notifications"
          >
            🔔
            <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand px-1 text-xs font-bold text-surface">
              {(user?.notifications || []).filter((n) => !n.read).length ?? 0}
            </span>
          </Link>

          {user ? (
            <button
              onClick={logout}
              className="hidden rounded-full border border-brand/40 bg-brand/20 px-4 py-2 text-sm font-semibold text-brand hover:bg-brand/30 md:inline-flex"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="hidden rounded-full border border-brand/40 bg-brand/20 px-4 py-2 text-sm font-semibold text-brand hover:bg-brand/30 md:inline-flex"
            >
              Login
            </Link>
          )}

          {user ? (
            <Link
              to="/profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-border bg-surface-subtle text-sm font-semibold"
            >
              {user.name?.[0]?.toUpperCase() || "P"}
            </Link>
          ) : (
            <Link
              to="/signup"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-border bg-surface-subtle text-sm font-semibold"
            >
              +
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

