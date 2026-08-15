import React, { useEffect, useState } from 'react'

export default function History(){
  const [items, setItems] = useState([])

  useEffect(()=>{
    fetch('/api/analyses').then(r=>r.json()).then(setItems).catch(()=>{})
  },[])

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Analysis History</h2>
      <ul>
        {items.map(item=> (
          <li key={item.id} className="p-2 bg-white mb-2 shadow-sm">
            <div className="font-semibold">{item.process_name}</div>
            <div className="text-sm text-gray-600">{item.industry} • {new Date(item.created_at).toLocaleString()}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
