const API_URL = import.meta.env.VITE_AI_API_URL || ''
const API_KEY = import.meta.env.VITE_AI_API_KEY || ''

export async function generateFromAI(prompt) {
  if (!API_URL || !API_KEY) {
    // local demo fallback
    return `Demo response for prompt: ${prompt}`
  }

  const payload = {
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }]
  }

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify(payload)
  })

  if (!res.ok) {
    const txt = await res.text()
    throw new Error(`${res.status} ${res.statusText}: ${txt}`)
  }

  const data = await res.json()
  if (data.choices && data.choices[0] && data.choices[0].message) {
    return data.choices[0].message.content
  }
  if (data.output) return data.output
  return JSON.stringify(data, null, 2)
}