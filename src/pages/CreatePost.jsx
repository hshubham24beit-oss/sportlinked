import { useState } from "react";
import * as api from "../services/api.js";

export default function CreatePost() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    tags: "",
    image: null,
    video: null
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      let imageUrl;
      let videoUrl;
      if (form.image) {
        const res = await api.uploadMedia(form.image, "image");
        imageUrl = res.url;
      }
      if (form.video) {
        const res = await api.uploadMedia(form.video, "video");
        videoUrl = res.url;
      }
      await api.createPost({
        title: form.title,
        description: form.content,
        tags: form.tags.split(",").map((t) => t.trim()),
        media: imageUrl,
        videoUrl
      });
      setStatus("Post created and sent to feed.");
      setForm({ title: "", content: "", tags: "", image: null, video: null });
    } catch (err) {
      setStatus(err?.response?.data?.message || "Could not create post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-surface-border bg-surface p-6 shadow-card">
      <h1 className="text-2xl font-bold text-white">Create a post</h1>
      <p className="text-sm text-gray-400">
        Share text, upload an image or silent reel, and tag players or tournaments.
      </p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <Field label="Title">
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg border border-surface-border bg-surface-subtle px-3 py-2 text-sm text-gray-100 focus:border-brand focus:outline-none"
            required
          />
        </Field>
        <Field label="Text post">
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            rows={4}
            className="w-full rounded-lg border border-surface-border bg-surface-subtle px-3 py-2 text-sm text-gray-100 focus:border-brand focus:outline-none"
          />
        </Field>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label="Image upload">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setForm({ ...form, image: e.target.files?.[0] })}
              className="w-full text-sm text-gray-300"
            />
          </Field>
          <Field label="Reel (video) upload">
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setForm({ ...form, video: e.target.files?.[0] })}
              className="w-full text-sm text-gray-300"
            />
          </Field>
        </div>
        <Field label="Tag players or tournaments (comma separated)">
          <input
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            className="w-full rounded-lg border border-surface-border bg-surface-subtle px-3 py-2 text-sm text-gray-100 focus:border-brand focus:outline-none"
          />
        </Field>

        {status && <p className="text-sm text-brand-light">{status}</p>}

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setForm({ title: "", content: "", tags: "", image: null, video: null })}
            className="rounded-xl border border-surface-border px-4 py-2 text-sm font-semibold text-gray-200 hover:border-brand hover:text-brand"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-surface hover:bg-brand-light disabled:opacity-60"
          >
            {loading ? "Publishing..." : "Publish"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block text-sm text-gray-300">
      {label}
      <div className="mt-1">{children}</div>
    </label>
  );
}

