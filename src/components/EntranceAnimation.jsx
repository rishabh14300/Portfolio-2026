import React, { useState, useEffect } from 'react'
import '../css/EntranceAnimation.css'

const EntranceAnimation = () => {
  const [showEntrance, setShowEntrance] = useState(true)

  useEffect(() => {
    // Play sound effect
    playEntranceSound()

    const timer = setTimeout(() => {
      setShowEntrance(false)
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  const playEntranceSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      
      // Create a sweet ascending chord sound
      const now = audioContext.currentTime
      const notes = [
        { freq: 523.25, start: now, duration: 0.3 }, // C5
        { freq: 659.25, start: now + 0.15, duration: 0.3 }, // E5
        { freq: 783.99, start: now + 0.3, duration: 0.5 }, // G5
        { freq: 1046.5, start: now + 0.45, duration: 0.6 }, // C6
      ]

      notes.forEach(({ freq, start, duration }) => {
        const osc = audioContext.createOscillator()
        const gain = audioContext.createGain()

        osc.frequency.value = freq
        osc.type = 'sine'

        gain.gain.setValueAtTime(0.3, start)
        gain.gain.exponentialRampToValueAtTime(0.01, start + duration)

        osc.connect(gain)
        gain.connect(audioContext.destination)

        osc.start(start)
        osc.stop(start + duration)
      })
    } catch (e) {
      console.log('Audio context not available')
      console.error(e)
    }
  }

  if (!showEntrance) return null

  return (
    <div className="entrance-container">
      {/* Particles */}
      <div className="particles-wrapper">
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} className="particle" style={{
            '--delay': `${i * 0.05}s`,
            '--duration': `${1.5 + Math.random() * 1.5}s`,
            '--tx': `${Math.random() * 600 - 300}px`,
            '--ty': `${Math.random() * 600 - 300}px`,
            left: '50%',
            top: '50%'
          }}></div>
        ))}
      </div>

      {/* Central content */}
      <div className="entrance-content">
        <div className="entrance-circles">
          <div className="pulse-circle circle-1"></div>
          <div className="pulse-circle circle-2"></div>
          <div className="pulse-circle circle-3"></div>
        </div>

        <h1 className="entrance-title">Welcome</h1>
        
        <div className="code-line">
          <span className="brace">{'{'}</span>
          <span className="text"> Portfolio </span>
          <span className="brace">{'}'}</span>
        </div>

        <div className="stars">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="star" style={{
              '--star-delay': `${i * 0.08}s`
            }}></div>
          ))}
        </div>
      </div>

      {/* Flash effect */}
      <div className="flash"></div>
    </div>
  )
}

export default EntranceAnimation
