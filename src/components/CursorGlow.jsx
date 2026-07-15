import { useEffect, useState } from "react"

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])

  return (
    <div
      style={{
        left: pos.x - 150,
        top: pos.y - 150,
      }}
      className="pointer-events-none fixed z-0 h-[300px] w-[300px] rounded-full
                 bg-[radial-gradient(circle,_rgba(0,255,156,0.15)_0%,_transparent_70%)]
                 blur-3xl transition-transform duration-100"
    />
  )
}
