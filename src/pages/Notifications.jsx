import { useEffect, useState } from "react";
import * as api from "../services/api.js";
import { sampleUser } from "../data/mockData.js";

export default function Notifications() {
  const [items, setItems] = useState(sampleUser.notifications || []);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.fetchNotifications();
        setItems(data);
      } catch (err) {
        setError("Using mock notifications");
      }
    };
    load();
  }, []);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      <div className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card">
        <p className="text-xs uppercase tracking-wide text-brand-light">Alerts</p>
        <h1 className="text-2xl font-bold text-white">Notifications</h1>
        {error && <p className="text-sm text-brand mt-2">{error}</p>}
      </div>
      {items.map((n) => (
        <div key={n.id || n._id} className="rounded-xl border border-surface-border bg-surface-subtle px-4 py-3">
          <p className="text-sm text-gray-200">{n.message}</p>
        </div>
      ))}
    </div>
  );
}

