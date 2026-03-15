import React, { useState, useEffect } from 'react'
import '../css/CoolLoader.css'

const CoolLoader = () => {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="cool-loader-container">
      <div className="load">
        <div className="a2d">
          <div className="circle" style={{ '--i': 0 }}></div>
          <div className="circle" style={{ '--i': 1 }}></div>
        </div>
      </div>
      <p className="loader-text">Loading Portfolio</p>
    </div>
  )
}

export default CoolLoader
