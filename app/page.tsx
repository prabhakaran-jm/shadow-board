"use client"

import { useState } from "react"

export default function Page() {
  const [decision, setDecision] = useState("")
  const [options, setOptions] = useState("")
  const [stakes, setStakes] = useState("")
  const [result, setResult] = useState<unknown>(null)
  const [busy, setBusy] = useState(false)

  async function handleSubmit() {
    setBusy(true)
    setResult(null)
    try {
      const resp = await fetch("/api/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ decision, options, stakes }),
      })
      const json = await resp.json()
      setResult(resp.ok ? json.data : json)
    } catch (err) {
      setResult({ error: "network_error", message: String(err) })
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="mx-auto max-w-[720px] px-6 py-12 space-y-4">
      <h1 className="text-xl">Shadow Board — sanity slice</h1>
      <textarea
        className="w-full bg-black/40 border border-gray-700 p-2 text-sm"
        rows={3}
        placeholder="decision"
        value={decision}
        onChange={(e) => setDecision(e.target.value)}
      />
      <textarea
        className="w-full bg-black/40 border border-gray-700 p-2 text-sm"
        rows={2}
        placeholder="options"
        value={options}
        onChange={(e) => setOptions(e.target.value)}
      />
      <textarea
        className="w-full bg-black/40 border border-gray-700 p-2 text-sm"
        rows={2}
        placeholder="stakes"
        value={stakes}
        onChange={(e) => setStakes(e.target.value)}
      />
      <button
        className="bg-gray-200 text-black px-3 py-1 text-sm disabled:opacity-50"
        disabled={busy}
        onClick={handleSubmit}
      >
        {busy ? "submitting..." : "submit"}
      </button>
      {result !== null && (
        <pre className="text-xs whitespace-pre-wrap bg-black/30 p-3 border border-gray-800 overflow-auto">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </main>
  )
}
