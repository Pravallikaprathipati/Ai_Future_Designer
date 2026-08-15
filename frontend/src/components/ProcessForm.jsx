import React, { useState } from 'react'

const sample = `Employee submits leave request by email. HR checks leave balance manually, forwards the request to manager, waits for approval, and then updates the leave record.`

export default function ProcessForm(){
  const [processName, setProcessName] = useState('Employee Leave Request')
  const [industry, setIndustry] = useState('IT')
  const [description, setDescription] = useState(sample)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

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
    <div className="space-y-4">
      <form onSubmit={submit} className="space-y-2">
        <div>
          <label className="block text-sm font-medium">Process name</label>
          <input value={processName} onChange={e=>setProcessName(e.target.value)} className="mt-1 p-2 border rounded w-full" />
        </div>
        <div>
          <label className="block text-sm font-medium">Industry</label>
          <input value={industry} onChange={e=>setIndustry(e.target.value)} className="mt-1 p-2 border rounded w-full" />
        </div>
        <div>
          <label className="block text-sm font-medium">Process description</label>
          <textarea value={description} onChange={e=>setDescription(e.target.value)} rows={6} className="mt-1 p-2 border rounded w-full" />
        </div>
        <div>
          <button disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">
            {loading ? 'Analysing...' : 'Analyse Process'}
          </button>
        </div>
      </form>

      {error && <div className="text-red-600">{error}</div>}

      {result && (
        <div className="bg-white p-4 shadow-sm">
          <h3 className="font-semibold">Summary</h3>
          <p>{result.summary}</p>
          <h4 className="mt-2 font-semibold">Recommendations</h4>
          <ul className="list-disc pl-6">
            {(result.recommendations || []).map((r,i)=>(
              <li key={i} className="mb-2">
                <div className="font-semibold">{r.title}</div>
                <div>{r.recommendation}</div>
                <div className="text-sm text-gray-600">{r.reason} — Benefit: {r.expected_benefit}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
