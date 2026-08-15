import React, { useState } from 'react'
import ProcessForm from '../components/ProcessForm'

export default function Home(){
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Analyze a Business Process</h2>
      <ProcessForm />
    </div>
  )
}
