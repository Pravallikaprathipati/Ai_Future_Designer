import React, { useEffect, useState } from "react";
import axios from "axios";

export default function History({ onSelect }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    axios
      .get("/api/analyses")
      .then((r) => {
        if (mounted) setItems(r.data || []);
      })
      .catch((e) => setError(e.message || "Failed to load history"));
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-md font-semibold">History</h3>
      {error && <div className="text-sm text-red-600">{error}</div>}
      <ul className="mt-2 divide-y">
        {items.length === 0 && <li className="text-sm text-gray-500">No analyses yet.</li>}
        {items.map((it) => (
          <li key={it.id} className="py-2 flex justify-between items-center">
            <div>
              <div className="font-medium">{it.process_name}</div>
              <div className="text-xs text-gray-500">{it.industry} • {new Date(it.created_at).toLocaleString()}</div>
            </div>
            <div>
              <button
                onClick={() => onSelect(it.ai_result)}
                className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-sm"
              >
                View
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
