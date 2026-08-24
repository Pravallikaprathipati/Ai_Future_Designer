import React, { useEffect, useState } from 'react'

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export default function History({ onSelect }){
  const [items, setItems] = useState([])

  useEffect(()=>{
    fetch(`${API_URL}/api/analyses`).then(r=>{
      if(!r.ok) throw new Error(`History request failed (${r.status})`)
      return r.json()
    }).then(setItems).catch(()=>{})
  },[])

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">History</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">Previous analyses</h2>
      </div>

      <ul className="space-y-3">
        {items.length === 0 ? (
          <li className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-500">
            No analyses saved yet. Run your first process review to populate history.
          </li>
        ) : items.map(item => (
          <li key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:bg-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="font-semibold text-slate-900">{item.process_name}</div>
                <div className="text-sm text-slate-500">{item.industry || 'General'} • {new Date(item.created_at).toLocaleString()}</div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onSelect(item)}
                  className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-50"
                >
                  View details
                </button>
                <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-700">Saved</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
