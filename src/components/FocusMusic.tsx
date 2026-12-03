import { useRef, useState } from 'react'

export default function FocusMusic() {
  const player = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')
  const [volume, setVolume] = useState(() => {
    try {
      const saved = localStorage.getItem('arena:music-volume')
      const value = saved === null ? 0.28 : Number(saved)
      return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0.28
    } catch { return 0.28 }
  })

  async function toggle() {
    const audio = player.current
    if (!audio) return
    if (!audio.paused) { audio.pause(); return }
    audio.volume = volume
    setError('')
    try { await audio.play() }
    catch { setError('Playback unavailable. Try again.') }
  }

  return <div className="focus-music">
    <audio ref={player} src="/audio/ember-study.mp3" loop preload="none"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => { setPlaying(false); setError('Playback unavailable. Try again.') }} />
    <button type="button" onClick={toggle} aria-label={playing ? 'Pause focus music' : 'Play focus music'}>
      <span aria-hidden="true">{playing ? 'Ⅱ' : '♪'}</span> {playing ? 'Pause music' : 'Focus music'}
    </button>
    {playing && <input aria-label="Music volume" type="range" min="0" max="1" step=".01" value={volume}
      onChange={event => {
        const value = Number(event.target.value)
        if (player.current) player.current.volume = value
        setVolume(value)
        try { localStorage.setItem('arena:music-volume', String(value)) } catch { /* optional */ }
      }} />}
    {error && <small role="status">{error}</small>}
  </div>
}
