import React, { useState } from 'react'
import Home from './pages/Home'
import History from './pages/History'
import AnalysisResult from './components/AnalysisResult'

export default function App(){
  const [route, setRoute] = useState('home')
  const [selectedAnalysis, setSelectedAnalysis] = useState(null)
  const navButton = (value, label) => (
    <button
      key={value}
      onClick={()=>setRoute(value)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition ${
        route === value
          ? 'bg-sky-600 text-white shadow-sm'
          : 'bg-white text-slate-600 hover:bg-slate-100'
      }`}
    >
      {label}
    </button>
  )

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-sky-600 font-semibold">Enterprise AI</p>
            <h1 className="text-xl font-bold">AI Future Process Designer</h1>
          </div>
          <nav className="flex items-center gap-2 rounded-full bg-slate-100 p-1">
            {navButton('home', 'Home')}
            {navButton('history', 'History')}
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {route === 'home' ? <Home /> : (
          <>
            <History onSelect={(item) => setSelectedAnalysis(item)} />
            {selectedAnalysis && (
              <div className="mt-6">
                <AnalysisResult data={selectedAnalysis.ai_result} />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
