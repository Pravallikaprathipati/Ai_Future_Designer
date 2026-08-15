import React, { useState } from 'react'

const sample = `Employee submits leave request by email. HR checks leave balance manually, forwards the request to manager, waits for approval, and then updates the leave record.`

export default function ProcessForm(){
  const [processName, setProcessName] = useState('Employee Leave Request')
  const [industry, setIndustry] = useState('IT')
  const [description, setDescription] = useState(sample)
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
      const r = await fetch('/api/analyze', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({process_name: processName, industry, process_description: description})
      })
      if(!r.ok){
        const text = await r.text()
        throw new Error(text || 'Request failed')
      }
      const data = await r.json()
      setResult(data.ai_result || data)
    }catch(err){
      setError(err.message)
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <form onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium">Process name</label>
          <input
            value={processName}
            onChange={e=>setProcessName(e.target.value)}
            className="mt-1 p-3 border rounded w-full shadow-sm"
            placeholder="Enter a short name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Industry</label>
          <input
            value={industry}
            onChange={e=>setIndustry(e.target.value)}
            className="mt-1 p-3 border rounded w-full shadow-sm"
            placeholder="e.g. Finance, IT"
          />
        </div>

        <div className="sm:col-span-3">
          <label className="block text-sm font-medium">Process description</label>
          <textarea
            value={description}
            onChange={e=>setDescription(e.target.value)}
            rows={8}
            className="mt-1 p-3 border rounded w-full shadow-sm"
            placeholder="Describe the steps, actors and pain points"
            required
          />
        </div>

        <div className="sm:col-span-3 flex items-center gap-3">
          <button
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
          >
            {loading && (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
              </svg>
            )}
            <span>{loading ? 'Analysing...' : 'Analyse Process'}</span>
          </button>

          <div className="text-sm text-gray-600">Tip: provide concrete step-by-step description for better results.</div>
        </div>
      </form>

      {error && <div className="mt-4 text-red-600">{error}</div>}

      {result && (
        <div className="mt-6 bg-white p-5 rounded-lg shadow">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold">AI Summary</h3>
              <p className="mt-2 text-gray-700">{result.summary}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button
                onClick={async ()=>{
                  try{
                    await navigator.clipboard.writeText(result.summary || '')
                    setCopied(true)
                    setTimeout(()=>setCopied(false),1500)
                  }catch(e){/* ignore */}
                }}
                className="px-3 py-1 bg-gray-100 rounded text-sm border"
              >
                {copied ? 'Copied' : 'Copy summary'}
              </button>
            </div>
          </div>

          <h4 className="mt-4 font-semibold">Recommendations</h4>
          <ul className="mt-2 divide-y">
            {(result.recommendations || []).map((r,i)=>(
              <li key={i} className="py-3">
                <div className="font-semibold text-gray-800">{r.title}</div>
                <div className="mt-1 text-gray-700">{r.recommendation}</div>
                <div className="mt-1 text-sm text-gray-500">{r.reason} — Benefit: {r.expected_benefit}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
