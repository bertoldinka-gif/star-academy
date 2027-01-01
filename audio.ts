let voiceCache: SpeechSynthesisVoice | null = null

function isSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  )
}

function pickVoice(): SpeechSynthesisVoice | null {
  if (voiceCache) return voiceCache
  const voices = window.speechSynthesis.getVoices()
  const english = voices.filter((voice) => voice.lang?.toLowerCase().startsWith('en'))
  const usEnglish = english.filter((voice) => voice.lang?.toLowerCase().replace('_', '-') === 'en-us')
  voiceCache =
    usEnglish.find((voice) => voice.default) ??
    usEnglish[0] ??
    english.find((voice) => voice.default) ??
    english[0] ??
    null
  return voiceCache
}

export function primeVoices() {
  if (!isSupported()) return
  window.speechSynthesis.getVoices()
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    voiceCache = null
    pickVoice()
  })
}

export function speak(text: string, options: { rate?: number; pitch?: number } = {}) {
  if (!isSupported() || !text) return
  const synth = window.speechSynthesis
  synth.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = options.rate ?? 0.92
  utterance.pitch = options.pitch ?? 1.05
  const voice = pickVoice()
  if (voice) utterance.voice = voice
  synth.speak(utterance)
}

export function stopSpeaking() {
  if (isSupported()) window.speechSynthesis.cancel()
}

export function estimateSpeechMs(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1500, 900 + words * 340)
}
