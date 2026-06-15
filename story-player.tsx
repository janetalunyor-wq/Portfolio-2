'use client'

import { useEffect, useRef, useState } from 'react'
import { Headphones, Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function StoryPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onTime = () => setCurrent(audio.currentTime)
    const onMeta = () => setDuration(audio.duration)
    const onEnd = () => setPlaying(false)

    // metadata may already be loaded before listeners attach
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setDuration(audio.duration)
    }

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('durationchange', onMeta)
    audio.addEventListener('ended', onEnd)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('durationchange', onMeta)
      audio.removeEventListener('ended', onEnd)
    }
  }, [])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      await audio.play()
      setPlaying(true)
    }
  }

  const handleListen = async () => {
    setOpen(true)
    const audio = audioRef.current
    if (!audio) return
    if (!playing) {
      await audio.play()
      setPlaying(true)
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = !audio.muted
    setMuted(audio.muted)
  }

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return
    const value = Number(e.target.value)
    audio.currentTime = value
    setCurrent(value)
  }

  const close = () => {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      setPlaying(false)
    }
    setOpen(false)
  }

  const progress = duration ? (current / duration) * 100 : 0

  return (
    <>
      <Button
        size="lg"
        variant="outline"
        onClick={handleListen}
        className="rounded-full border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
      >
        <Headphones className="size-4" />
        Listen to My Story
      </Button>

      {/* hidden native audio element */}
      <audio ref={audioRef} src="/janet-story.mp3" preload="metadata" />

      <div
        className={cn(
          'fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-4 transition-all duration-500',
          open
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-8 opacity-0',
        )}
        role="region"
        aria-label="Janet's story audio player"
      >
        <div className="flex w-full max-w-xl items-center gap-3 rounded-2xl border border-primary/15 bg-card/95 p-3 shadow-xl shadow-primary/15 backdrop-blur md:gap-4 md:p-4">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause story' : 'Play story'}
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            {playing ? (
              <Pause className="size-5" />
            ) : (
              <Play className="size-5 translate-x-0.5" />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-sm font-semibold text-foreground">
                My Story — Janet Mary
              </p>
              <span className="shrink-0 font-mono text-xs text-muted-foreground">
                {formatTime(current)} / {formatTime(duration)}
              </span>
            </div>

            <div className="relative mt-2 h-1.5 w-full">
              <div className="absolute inset-0 rounded-full bg-secondary" />
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-primary"
                style={{ width: `${progress}%` }}
              />
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={current}
                onChange={seek}
                aria-label="Seek"
                className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:size-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {muted ? (
              <VolumeX className="size-4" />
            ) : (
              <Volume2 className="size-4" />
            )}
          </button>

          <button
            type="button"
            onClick={close}
            aria-label="Close player"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
    </>
  )
}
