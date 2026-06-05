const API_KEY = import.meta.env.VITE_GEMINI_API_KEY

export async function generateFromGemini(prompt) {
  if (!API_KEY) {
    return `Gemini demo response for prompt: ${prompt}`
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    }
  )

  if (!response.ok) {
    const txt = await response.text()
    throw new Error(txt)
  }

  const data = await response.json()

  return (
    data.candidates?.[0]?.content?.parts?.[0]?.text ||
    'No response received'
  )
}