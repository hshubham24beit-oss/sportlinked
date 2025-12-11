import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/layout/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Profile from "./pages/Profile.jsx";
import CreatePost from "./pages/CreatePost.jsx";
import Search from "./pages/Search.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import Notifications from "./pages/Notifications.jsx";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-8 text-center text-gray-400">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function Shell({ children }) {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-10 pt-6">{children}</main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Shell>
            <Home />
          </Shell>
        }
      />
      <Route
        path="/profile"
        element={
          <Shell>
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          </Shell>
        }
      />
      <Route
        path="/create"
        element={
          <Shell>
            <ProtectedRoute>
              <CreatePost />
            </ProtectedRoute>
          </Shell>
        }
      />
      <Route
        path="/search"
        element={
          <Shell>
            <Search />
          </Shell>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route
        path="/notifications"
        element={
          <Shell>
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          </Shell>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
