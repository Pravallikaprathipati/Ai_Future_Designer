import React, { useState } from 'react'

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export default function ProcessForm(){
  const [processName, setProcessName] = useState('')
  const [industry, setIndustry] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [copied, setCopied] = useState(false)

  async function submit(e){
    e.preventDefault()
    setError(null)
    setLoading(true)
    setResult(null)
    try{
      const r = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({process_name: processName, industry, process_description: description})
      })
      if(!r.ok){
        const text = await r.text()
        throw new Error(text || `Request failed (${r.status})`)
      }
      const text = await r.text()
      if(!text) throw new Error('The analysis service returned an empty response')
      let data
      try{
        data = JSON.parse(text)
      }catch{
        throw new Error('The analysis service returned an invalid response')
      }
      setResult(data.ai_result || data)
    }catch(err){
      setError(err.message)
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/60 md:p-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">Analysis input</p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900">Describe the process</h3>
          </div>
          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">AI-assisted</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">Process name</label>
            <input
              value={processName}
              onChange={e=>setProcessName(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-0 transition focus:border-sky-500 focus:bg-white"
              placeholder="Enter a short name"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Industry</label>
            <input
              value={industry}
              onChange={e=>setIndustry(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white"
              placeholder="e.g. Finance, IT"
            />
          </div>

          <div className="md:col-span-3">
            <label className="mb-2 block text-sm font-medium text-slate-700">Process description</label>
            <textarea
              value={description}
              onChange={e=>setDescription(e.target.value)}
              rows={8}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white"
              placeholder="Example: Employee submits a request by email. HR checks the details, routes it for approval, and updates the record."
              required
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <button
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading && (
              <svg className="h-5 w-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
              </svg>
            )}
            <span>{loading ? 'Analysing...' : 'Analyse Process'}</span>
          </button>

          <div className="text-sm text-slate-500">Tip: provide concrete step-by-step detail for stronger AI recommendations.</div>
        </div>
      </form>

      {error && (
        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">AI summary</p>
              <h3 className="mt-2 text-xl font-bold text-slate-900">Operational insight</h3>
              <p className="mt-3 text-slate-700">{result.summary}</p>
            </div>
            <button
              onClick={async ()=>{
                try{
                  await navigator.clipboard.writeText(result.summary || '')
                  setCopied(true)
                  setTimeout(()=>setCopied(false),1500)
                }catch(e){/* ignore */}
              }}
              className="rounded-full border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
            >
              {copied ? 'Copied' : 'Copy summary'}
            </button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Problems</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                {(result.problems || []).map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div className="rounded-2xl bg-sky-50 p-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">Automation opportunities</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                {(result.automation_opportunities || []).map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Expected benefits</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                {(result.expected_benefits || []).map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">Risks</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                {(result.risks || []).map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div className="rounded-2xl border border-sky-100 bg-sky-50 p-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">Confidence</h4>
              <p className="mt-3 text-lg font-semibold capitalize text-slate-800">{result.confidence || 'Unknown'}</p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-lg font-bold text-slate-900">Recommendations</h4>
            <ul className="mt-4 space-y-4">
              {(result.recommendations || []).map((r,i)=>(
                <li key={i} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold text-slate-900">{r.title}</div>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">Priority</span>
                  </div>
                  <div className="mt-2 text-slate-700">{r.recommendation}</div>
                  <div className="mt-2 text-sm text-slate-500">{r.reason} • Expected benefit: {r.expected_benefit}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
