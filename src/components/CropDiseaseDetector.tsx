'use client'
import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface DiseaseResult {
  disease: string
  confidence: string
  severity: string
  description: string
  symptoms: string[]
  causes: string[]
  suggestions: string[]
  pesticides: {
    name: string
    type: string
    dosage: string
    frequency: string
    precautions: string
  }[]
  organic_remedies: string[]
  prevention: string[]
}

export default function CropDiseaseDetector({ language = 'en' }: { language?: string }) {
  const [image, setImage] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<DiseaseResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file.')
      return
    }
    setImageFile(file)
    setResult(null)
    setError(null)
    const reader = new FileReader()
    reader.onload = e => setImage(e.target?.result as string)
    reader.readAsDataURL(file)
  }, [])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const analyzeDisease = async () => {
    if (!image || !imageFile) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const base64 = image.split(',')[1]
      const mediaType = imageFile.type as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp'

      const systemPrompt = `You are an expert agricultural pathologist and crop disease specialist with deep knowledge of Indian farming. 
Analyze the crop image and identify any diseases, pests, or nutrient deficiencies present.
Respond ONLY with a valid JSON object in this exact format (no markdown, no extra text):
{
  "disease": "Disease name (be specific)",
  "confidence": "High/Medium/Low",
  "severity": "Mild/Moderate/Severe/Critical",
  "description": "Brief description of the disease",
  "symptoms": ["symptom 1", "symptom 2", "symptom 3"],
  "causes": ["cause 1", "cause 2"],
  "suggestions": ["action 1", "action 2", "action 3", "action 4"],
  "pesticides": [
    {
      "name": "Pesticide/Fungicide name",
      "type": "Fungicide/Bactericide/Insecticide/Nematicide",
      "dosage": "exact dosage per liter/acre",
      "frequency": "application frequency",
      "precautions": "safety precautions"
    }
  ],
  "organic_remedies": ["remedy 1", "remedy 2", "remedy 3"],
  "prevention": ["prevention tip 1", "prevention tip 2", "prevention tip 3"]
}
If no disease is found, still return the JSON with disease: "Healthy Plant" and appropriate info.
Always recommend at least 2-3 specific pesticides/fungicides with accurate dosages used in Indian agriculture.`

      const response = await fetch('/api/disease-detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64, mediaType, language }),
      })

      if (!response.ok) throw new Error('Analysis failed')

      const data = await response.json()
      if (data.error) throw new Error(data.error)
      setResult(data.result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze image. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setImage(null)
    setImageFile(null)
    setResult(null)
    setError(null)
  }

  const severityColor = (s: string) => {
    if (s === 'Critical') return '#ff1744'
    if (s === 'Severe') return '#ff5722'
    if (s === 'Moderate') return '#f5a623'
    return '#4caf50'
  }

  const confidenceColor = (c: string) => {
    if (c === 'High') return '#4caf50'
    if (c === 'Medium') return '#f5a623'
    return '#ff5722'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="farm-card rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div
        className="px-5 py-4 border-b border-harvest/10"
        style={{ background: 'linear-gradient(135deg, rgba(61,31,0,0.9), rgba(180,0,0,0.15))' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-ember/20 border border-ember/40 flex items-center justify-center text-xl">
            🔬
          </div>
          <div>
            <div className="font-display text-harvest text-base leading-none">Crop Disease Detector</div>
            <div className="text-xs text-sprout mt-0.5">● AI-Powered Plant Pathology</div>
          </div>
          {image && (
            <button onClick={reset} className="ml-auto text-xs text-grain/40 hover:text-ember transition-colors border border-white/10 rounded-full px-3 py-1">
              🔄 New Scan
            </button>
          )}
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Upload Zone */}
        {!image ? (
          <motion.div
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            animate={{ borderColor: dragOver ? '#f5a623' : 'rgba(245,166,35,0.2)' }}
            className="cursor-pointer rounded-2xl border-2 border-dashed p-10 flex flex-col items-center gap-4 transition-all duration-300 hover:bg-white/5 relative overflow-hidden"
            style={{ borderColor: 'rgba(245,166,35,0.2)' }}
          >
            {/* Animated background dots */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-harvest/5"
                  style={{
                    width: 60 + i * 20,
                    height: 60 + i * 20,
                    left: `${10 + i * 15}%`,
                    top: `${10 + i * 10}%`,
                  }}
                  animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
                />
              ))}
            </div>

            <motion.div
              animate={{ y: dragOver ? -8 : 0 }}
              className="text-6xl relative z-10"
            >
              🌿
            </motion.div>
            <div className="text-center relative z-10">
              <p className="text-grain/80 font-semibold text-sm">Upload Crop Image</p>
              <p className="text-grain/40 text-xs mt-1">Drag & drop or click to browse</p>
              <p className="text-grain/30 text-xs mt-0.5">JPG, PNG, WEBP supported</p>
            </div>
            <div
              className="relative z-10 px-5 py-2 rounded-full text-sm font-semibold text-soil"
              style={{ background: 'linear-gradient(135deg, #f5a623, #ffd700)' }}
            >
              📷 Choose Image
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
          </motion.div>
        ) : (
          <div className="space-y-4">
            {/* Image Preview */}
            <div className="relative rounded-2xl overflow-hidden border border-harvest/20" style={{ maxHeight: '280px' }}>
              <img src={image} alt="Crop" className="w-full object-cover" style={{ maxHeight: '280px' }} />
              {loading && (
                <div className="absolute inset-0 bg-soil/80 flex flex-col items-center justify-center gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="text-4xl"
                  >
                    🔬
                  </motion.div>
                  <p className="text-harvest text-sm font-semibold">Analyzing disease patterns...</p>
                  <div className="flex gap-1">
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-harvest"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
                      />
                    ))}
                  </div>
                  <div className="space-y-1 text-center">
                    {['Scanning leaf patterns...', 'Checking for pathogens...', 'Identifying disease...'].map((t, i) => (
                      <motion.p
                        key={i}
                        className="text-xs text-grain/40"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 1.2 }}
                      >
                        {t}
                      </motion.p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {!result && !loading && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={analyzeDisease}
                className="w-full py-4 rounded-2xl font-bold text-soil text-base flex items-center justify-center gap-2"
                style={{ background: 'linear-gradient(135deg, #f5a623, #ffd700)' }}
              >
                <span>🔬</span>
                <span>Detect Disease & Get Treatment</span>
              </motion.button>
            )}
          </div>
        )}

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl p-4 border border-ember/30 bg-ember/10 text-sm text-grain/80"
          >
            ⚠️ {error}
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              {/* Disease Summary Card */}
              <div
                className="rounded-2xl p-5 border"
                style={{
                  background: 'linear-gradient(135deg, rgba(61,31,0,0.9), rgba(180,0,0,0.1))',
                  borderColor: severityColor(result.severity) + '44',
                  boxShadow: `0 0 30px ${severityColor(result.severity)}11`,
                }}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-harvest font-bold text-lg">{result.disease}</h3>
                    <p className="text-grain/60 text-sm mt-1">{result.description}</p>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-shrink-0">
                    <span
                      className="text-xs px-2.5 py-1 rounded-full font-bold text-center"
                      style={{ background: severityColor(result.severity) + '22', color: severityColor(result.severity), border: `1px solid ${severityColor(result.severity)}44` }}
                    >
                      {result.severity}
                    </span>
                    <span
                      className="text-xs px-2.5 py-1 rounded-full font-bold text-center"
                      style={{ background: confidenceColor(result.confidence) + '22', color: confidenceColor(result.confidence), border: `1px solid ${confidenceColor(result.confidence)}44` }}
                    >
                      {result.confidence} Conf.
                    </span>
                  </div>
                </div>

                {/* Symptoms */}
                <div className="mb-3">
                  <p className="text-xs text-grain/40 mb-2 uppercase tracking-wider">🔍 Symptoms</p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.symptoms.map((s, i) => (
                      <span key={i} className="text-xs px-2 py-1 rounded-full bg-ember/10 border border-ember/20 text-grain/70">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Causes */}
                <div>
                  <p className="text-xs text-grain/40 mb-2 uppercase tracking-wider">⚡ Causes</p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.causes.map((c, i) => (
                      <span key={i} className="text-xs px-2 py-1 rounded-full bg-harvest/10 border border-harvest/20 text-grain/70">{c}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Immediate Suggestions */}
              <div className="rounded-2xl p-4 border border-sprout/20 bg-sprout/5">
                <p className="text-xs text-grain/40 mb-3 uppercase tracking-wider flex items-center gap-1.5">
                  <span>💡</span> Immediate Action Plan
                </p>
                <div className="space-y-2">
                  {result.suggestions.map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-2"
                    >
                      <span className="text-sprout font-bold text-sm flex-shrink-0">{i + 1}.</span>
                      <p className="text-grain/80 text-sm">{s}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Pesticides */}
              <div className="rounded-2xl p-4 border border-harvest/20" style={{ background: 'rgba(245,166,35,0.04)' }}>
                <p className="text-xs text-grain/40 mb-3 uppercase tracking-wider flex items-center gap-1.5">
                  <span>🧪</span> Recommended Pesticides & Treatments
                </p>
                <div className="space-y-3">
                  {result.pesticides.map((p, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="rounded-xl p-4 border"
                      style={{
                        background: 'linear-gradient(135deg, rgba(61,31,0,0.8), rgba(26,15,0,0.9))',
                        borderColor: 'rgba(245,166,35,0.2)',
                      }}
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div>
                          <p className="text-harvest font-bold text-sm">{p.name}</p>
                          <span
                            className="text-xs px-2 py-0.5 rounded-full mt-1 inline-block"
                            style={{ background: 'rgba(76,175,80,0.2)', color: '#4caf50', border: '1px solid rgba(76,175,80,0.3)' }}
                          >
                            {p.type}
                          </span>
                        </div>
                        <div className="text-2xl">🧴</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-lg p-2 bg-white/5">
                          <p className="text-xs text-grain/40 mb-0.5">💊 Dosage</p>
                          <p className="text-xs text-grain/80 font-medium">{p.dosage}</p>
                        </div>
                        <div className="rounded-lg p-2 bg-white/5">
                          <p className="text-xs text-grain/40 mb-0.5">🔁 Frequency</p>
                          <p className="text-xs text-grain/80 font-medium">{p.frequency}</p>
                        </div>
                      </div>
                      <div className="mt-2 rounded-lg p-2 bg-ember/10 border border-ember/20">
                        <p className="text-xs text-ember/80">⚠️ {p.precautions}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Organic Remedies */}
              <div className="rounded-2xl p-4 border border-leaf/20 bg-leaf/5">
                <p className="text-xs text-grain/40 mb-3 uppercase tracking-wider flex items-center gap-1.5">
                  <span>🌿</span> Organic Remedies
                </p>
                <div className="space-y-2">
                  {result.organic_remedies.map((r, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-leaf text-sm">🍃</span>
                      <p className="text-grain/70 text-sm">{r}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prevention */}
              <div className="rounded-2xl p-4 border border-sky/20 bg-sky/5">
                <p className="text-xs text-grain/40 mb-3 uppercase tracking-wider flex items-center gap-1.5">
                  <span>🛡️</span> Prevention Tips
                </p>
                <div className="space-y-2">
                  {result.prevention.map((p, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-sky text-sm">✓</span>
                      <p className="text-grain/70 text-sm">{p}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Disclaimer */}
              <p className="text-xs text-grain/25 text-center px-4">
                ⚠️ AI analysis is indicative only. Always consult a local agronomist for precise diagnosis. Follow pesticide label instructions.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
