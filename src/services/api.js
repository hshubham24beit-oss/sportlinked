import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

api.interceptors.request.use((config) => {
  const saved = localStorage.getItem("sportslinked_auth");
  if (saved) {
    const { token } = JSON.parse(saved);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const unwrap = (promise) => promise.then((res) => res.data);

export const login = (body) => unwrap(api.post("/auth/login", body));
export const signup = (body) => unwrap(api.post("/auth/signup", body));
export const forgotPassword = (body) =>
  unwrap(api.post("/auth/forgot-password", body));
export const me = () => unwrap(api.get("/auth/me"));

export const fetchFeed = () => unwrap(api.get("/posts/feed"));
export const createPost = (body) => unwrap(api.post("/posts", body));
export const boostPost = (id) => unwrap(api.post(`/posts/${id}/boost`));
export const commentOnPost = (id, content) =>
  unwrap(api.post(`/posts/${id}/comments`, { content }));
export const sharePost = (id) => unwrap(api.post(`/posts/${id}/share`));

export const createReel = (body) => unwrap(api.post("/reels", body));
export const search = (params) => unwrap(api.get("/search", { params }));

export const fetchNotifications = () => unwrap(api.get("/notifications"));

export const uploadMedia = (file, type = "image") => {
  const form = new FormData();
  form.append("media", file);
  form.append("type", type);
  return unwrap(
    api.post("/uploads", form, {
      headers: { "Content-Type": "multipart/form-data" }
    })
  );
};

