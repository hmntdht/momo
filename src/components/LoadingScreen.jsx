import React, { useState, useEffect } from 'react'

const messages = [
  "hold up, cooking rn 🍳",
  "no cap, almost there ✋",
  "bro really said loading...",
  "it's giving patience 💅",
  "vibes loading, one sec fr",
]

const LoadingScreen = () => {
  const [msgIndex, setMsgIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length)
    }, 1400)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="flex gap-2">
        <span className="w-4 h-4 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-4 h-4 rounded-full bg-pink-500 animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-4 h-4 rounded-full bg-orange-400 animate-bounce"></span>
      </div>

      <p className="text-lg font-semibold text-gray-700 animate-pulse transition-all duration-300">
        {messages[msgIndex]}
      </p>
    </div>
  )
}

export default LoadingScreen