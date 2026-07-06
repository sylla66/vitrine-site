import { useState, useEffect, useCallback, useRef } from "react"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Carousel({ items, className, autoPlay = true, interval = 5000 }) {
  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(autoPlay)
  const timerRef = useRef(null)
  const videoRefs = useRef([])

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % items.length)
  }, [items.length])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + items.length) % items.length)
  }, [items.length])

  const goTo = useCallback((index) => {
    setCurrent(index)
  }, [])

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(next, interval)
    }
    return () => clearInterval(timerRef.current)
  }, [isPlaying, next, interval])

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return
      if (i === current) {
        video.currentTime = 0
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    })
  }, [current])

  if (!items || items.length === 0) return null

  return (
    <div className={cn("relative group overflow-hidden rounded-2xl", className)}>
      <div className="relative aspect-video overflow-hidden bg-muted">
        {items.map((item, index) => (
          <div
            key={index}
            className={cn(
              "absolute inset-0 transition-all duration-700 ease-in-out",
              index === current ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
            )}
          >
            {item.type === "video" ? (
              <>
                {item.poster && (
                  <img
                    src={item.poster}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <video
                  ref={(el) => { videoRefs.current[index] = el }}
                  src={item.src}
                  className="h-full w-full object-cover"
                  muted
                  loop
                  playsInline
                  controls
                  preload="auto"
                />
              </>
            ) : (
              <img
                src={item.src}
                alt={item.alt || ""}
                className="h-full w-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
                draggable={false}
              />
            )}
            {item.caption && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-6 pt-12">
                <p className="text-white text-lg md:text-xl font-semibold">{item.caption}</p>
                {item.description && (
                  <p className="text-white/80 text-sm mt-1 max-w-xl">{item.description}</p>
                )}
              </div>
            )}
          </div>
        ))}

        <div className="absolute inset-0 flex items-center justify-between px-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={prev}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-foreground shadow-lg hover:bg-background transition-all"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-foreground shadow-lg hover:bg-background transition-all"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-background/60 backdrop-blur-sm text-foreground opacity-0 group-hover:opacity-100 transition-all hover:bg-background"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </div>

      {items.length > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                index === current
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
            />
          ))}
        </div>
      )}
    </div>
  )
}
