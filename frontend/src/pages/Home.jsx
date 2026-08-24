import React from 'react'
import ProcessForm from '../components/ProcessForm'

export default function Home(){
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-r from-sky-600 via-cyan-500 to-blue-700 p-8 text-white shadow-xl">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-sky-100">Process intelligence</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Turn operational complexity into smarter automation.</h2>
          <p className="mt-4 text-sky-50/90 text-base md:text-lg">
            Analyse business workflows, identify bottlenecks, and surface practical automation opportunities with AI guidance.
          </p>
        </div>
      </section>

      <ProcessForm />
    </div>
  )
}
