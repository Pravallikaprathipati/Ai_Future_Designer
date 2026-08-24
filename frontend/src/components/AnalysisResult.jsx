import React from "react";

function Recommendation({ r }) {
  return (
    <div className="p-3 border rounded mb-2 bg-gray-50">
      <div className="flex justify-between items-start">
        <div>
          <div className="font-semibold">{r.title || r.recommendation || 'Recommendation'}</div>
          <div className="text-sm text-gray-600 mt-1">Problem: {r.problem}</div>
        </div>
        <div className="text-sm text-gray-500">{r.expected_benefit}</div>
      </div>
      <div className="mt-2 text-sm">Why: {r.reason}</div>
    </div>
  );
}

export default function AnalysisResult({ data }) {
  if (!data) return null;

  const {
    summary,
    current_steps = [],
    problems = [],
    repetitive_tasks = [],
    automation_opportunities = [],
    recommendations = [],
    expected_benefits = [],
    risks = [],
    confidence,
    additional_information_needed = [],
  } = data;

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold">AI Analysis</h2>
      <div className="mt-3">
        <div className="text-sm text-gray-700">{summary}</div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold">Current Steps</h3>
          <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
            {current_steps.length ? current_steps.map((s, i) => <li key={i}>{s}</li>) : <li>Not provided</li>}
          </ul>

          <h3 className="font-semibold mt-3">Problems</h3>
          <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
            {problems.length ? problems.map((p, i) => <li key={i}>{p}</li>) : <li>None identified</li>}
          </ul>

          <h3 className="font-semibold mt-3">Repetitive tasks</h3>
          <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
            {repetitive_tasks.length ? repetitive_tasks.map((p, i) => <li key={i}>{p}</li>) : <li>None</li>}
          </ul>

          <h3 className="font-semibold mt-3">Expected benefits</h3>
          <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
            {expected_benefits.length ? expected_benefits.map((benefit, i) => <li key={i}>{benefit}</li>) : <li>Not provided</li>}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Automation Opportunities</h3>
          <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
            {automation_opportunities.length ? automation_opportunities.map((p, i) => <li key={i}>{p}</li>) : <li>None</li>}
          </ul>

          <h3 className="font-semibold mt-3">Risks</h3>
          <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
            {risks.length ? risks.map((p, i) => <li key={i}>{p}</li>) : <li>None</li>}
          </ul>

          <div className="mt-3 text-sm">
            <strong>Confidence:</strong> <span className="text-indigo-700">{confidence || 'unknown'}</span>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-semibold">Recommendations</h3>
        <div className="mt-2">
          {recommendations.length ? recommendations.map((r, i) => <Recommendation key={i} r={r} />) : <div className="text-sm text-gray-600">No recommendations</div>}
        </div>
      </div>

      {additional_information_needed && additional_information_needed.length > 0 && (
        <div className="mt-4 text-sm text-yellow-700">
          <strong>Additional information needed:</strong>
          <ul className="list-disc ml-5 mt-2">
            {additional_information_needed.map((a, i) => <li key={i}>{a}</li>)}
          </ul>
        </div>
      )}

    </div>
  );
}
