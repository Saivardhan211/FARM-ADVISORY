import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, mediaType, language } = await req.json()

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 })
    }

    const userPrompt = `You are an expert agricultural pathologist with deep knowledge of Indian farming crops like rice, wheat, cotton, sugarcane, tomato, chili, turmeric, etc.

Analyze this crop image for diseases, pests, or nutrient deficiencies.
Respond ONLY with a valid raw JSON object — no markdown, no backticks, no extra text.

Use exactly this structure:
{
  "disease": "Specific disease name (e.g. Powdery Mildew, Leaf Blight, Rust, Bacterial Wilt)",
  "confidence": "High or Medium or Low",
  "severity": "Mild or Moderate or Severe or Critical",
  "description": "2-3 sentence description of what you observe",
  "symptoms": ["symptom 1", "symptom 2", "symptom 3"],
  "causes": ["cause 1", "cause 2"],
  "suggestions": ["Immediate step 1", "Step 2", "Step 3", "Step 4"],
  "pesticides": [
    {
      "name": "Mancozeb 75% WP",
      "type": "Fungicide",
      "dosage": "2.5g per liter of water or 600g per acre",
      "frequency": "Every 7-10 days, max 3 applications",
      "precautions": "Wear gloves and mask. Do not apply before rain. Keep away from water bodies."
    },
    {
      "name": "Copper Oxychloride 50% WP",
      "type": "Fungicide/Bactericide",
      "dosage": "3g per liter or 750g per acre",
      "frequency": "Every 10-14 days",
      "precautions": "Avoid mixing with alkaline pesticides. PHI: 7 days."
    },
    {
      "name": "Carbendazim 50% WP",
      "type": "Systemic Fungicide",
      "dosage": "1g per liter or 250g per acre",
      "frequency": "Every 10 days, max 2 applications",
      "precautions": "Rotate with other fungicides to prevent resistance."
    }
  ],
  "organic_remedies": ["Neem oil spray 5ml per liter water", "Organic remedy 2", "Organic remedy 3"],
  "prevention": ["Prevention tip 1", "Prevention tip 2", "Prevention tip 3"]
}

Always recommend 2-3 specific pesticides used in Indian agriculture with accurate dosages. If the plant looks healthy, set disease to "Healthy Plant" and still provide general prevention tips.
Language preference: ${language || 'en'}`

    const validMediaType = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(mediaType)
      ? mediaType
      : 'image/jpeg'

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-4-scout-17b-16e-instruct',
        max_tokens: 2000,
        temperature: 0.3,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: `data:${validMediaType};base64,${imageBase64}`,
                },
              },
              {
                type: 'text',
                text: userPrompt,
              },
            ],
          },
        ],
      }),
    })

    if (!response.ok) {
      const err = await response.json()
      throw new Error(err?.error?.message || 'Image analysis failed')
    }

    const data = await response.json()
    const rawText = data.choices?.[0]?.message?.content || ''
    const cleaned = rawText.replace(/```json|```/g, '').trim()

    let result
    try {
      result = JSON.parse(cleaned)
    } catch {
      const match = cleaned.match(/\{[\s\S]*\}/)
      if (match) {
        result = JSON.parse(match[0])
      } else {
        throw new Error('Could not parse disease analysis response')
      }
    }

    return NextResponse.json({ result })
  } catch (error: unknown) {
    console.error('Disease detection error:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
