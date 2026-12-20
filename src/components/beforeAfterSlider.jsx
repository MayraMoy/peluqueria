import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

export function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
}) {
  const [position, setPosition] = useState(50)

  return (
    <div className="relative h-full w-full select-none overflow-hidden rounded-xl border border-sand/50 bg-cream/30 shadow-sm">
      <img
        src={afterImage}
        alt={afterAlt}
        loading="lazy"
        className="h-full w-full object-cover"
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeAlt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-espresso/80 px-2.5 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-sm">
        Antes
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-sm bg-white/90 px-2.5 py-1 text-xs font-medium tracking-wide text-espresso backdrop-blur-sm">
        Después
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.35)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-white text-espresso shadow-md">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Deslizar para comparar antes y después"
        className="absolute inset-0 z-10 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  )
}

export default BeforeAfterSlider
