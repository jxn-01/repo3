import React, { useState } from 'react'
import { generateFromAI } from './AiService'
import { generateFromGemini } from './GeminiService'

export default function App() {
  const [prompt, setPrompt] = useState('Write a short poem about coding')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [model, setModel] = useState('openai')

  async function handleGenerate() {
    setLoading(true)
    setResult('')
    try {
      const res =
        model === 'gemini'
          ? await generateFromGemini(prompt)
          : await generateFromAI(prompt)
      setResult(res)
    } catch (e) {
      setResult('Error: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <h1>React AI Starter</h1>
      <div className="model-selector">
        <button
          type="button"
          onClick={() => setModel('openai')}
          className={model === 'openai' ? 'active' : ''}
        >
          OpenAI
        </button>
        <button
          type="button"
          onClick={() => setModel('gemini')}
          className={model === 'gemini' ? 'active' : ''}
        >
          Gemini
        </button>
      </div>
      <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={4} />
      <div>
        <button onClick={handleGenerate} disabled={loading}>
          {loading ? 'Generating…' : 'Generate'}
        </button>
      </div>
      <pre className="result">{result}</pre>
    </div>
  )
}