import React, { useState } from 'react'
import Home from './pages/Home'
import History from './pages/History'

export default function App(){
  const [route, setRoute] = useState('home')
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="p-4 bg-white shadow-sm">
        <div className="container mx-auto flex justify-between">
          <h1 className="text-lg font-semibold">AI Future Process Designer</h1>
          <nav>
            <button onClick={()=>setRoute('home')} className="mr-2">Home</button>
            <button onClick={()=>setRoute('history')}>History</button>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-4">
        {route === 'home' ? <Home /> : <History />}
      </main>
    </div>
  )
}
