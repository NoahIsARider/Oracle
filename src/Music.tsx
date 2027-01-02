import {useEffect, useState} from 'react'

const track = new Audio(import.meta.env.BASE_URL + 'first-laurel.mp3')
track.loop = true
track.volume = 0.34
const preference = 'oracle.first-laurel.enabled'

export function Music() {
  const [enabled, setEnabled] = useState(localStorage.getItem(preference) !== 'off')
  useEffect(() => {
    const play = () => {
      if (enabled && !document.hidden && track.paused) void track.play().catch(() => {})
    }
    const visibility = () => document.hidden ? track.pause() : play()
    if (enabled) play()
    else track.pause()
    window.addEventListener('pointerdown', play)
    window.addEventListener('keydown', play)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      window.removeEventListener('pointerdown', play)
      window.removeEventListener('keydown', play)
      document.removeEventListener('visibilitychange', visibility)
      track.pause()
    }
  }, [enabled])
  return <button className="music-toggle" type="button" aria-pressed={enabled} title="The First Laurel · Music"
    style={{position:'fixed',zIndex:2000,background:'#121e21da',color:'#efce8b',border:'1px solid #967345',padding:'4px 9px',font:'bold 13px Alegreya',cursor:'pointer'}}
    onClick={() => {
      localStorage.setItem(preference,enabled ? 'off' : 'on')
      setEnabled(!enabled)
    }}>Music · {enabled ? 'On' : 'Off'}</button>
}

