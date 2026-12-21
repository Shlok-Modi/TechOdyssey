import { useEffect, useRef, useState } from "react"

/** Generative reactor-hum drone with a live analyser visualizer. */
export default function AudioToggle() {
  const [on, setOn] = useState(false)
  const ctx = useRef<AudioContext | null>(null)
  const master = useRef<GainNode | null>(null)
  const analyser = useRef<AnalyserNode | null>(null)
  const bars = useRef<(HTMLSpanElement | null)[]>([])

  const build = () => {
    const context = new AudioContext()
    const out = context.createGain()
    out.gain.value = 0
    const filter = context.createBiquadFilter()
    filter.type = "lowpass"
    filter.frequency.value = 520
    filter.Q.value = 6
    const an = context.createAnalyser()
    an.fftSize = 64
    filter.connect(out).connect(an).connect(context.destination)
    ;[
      [55, "sawtooth", 0.05],
      [55.4, "sawtooth", 0.05],
      [110, "sine", 0.08],
      [164.8, "triangle", 0.025],
    ].forEach(([f, type, g]) => {
      const osc = context.createOscillator()
      osc.type = type as OscillatorType
      osc.frequency.value = f as number
      const gain = context.createGain()
      gain.gain.value = g as number
      osc.connect(gain).connect(filter)
      osc.start()
    })
    const lfo = context.createOscillator()
    lfo.frequency.value = 0.12
    const depth = context.createGain()
    depth.gain.value = 320
    lfo.connect(depth).connect(filter.frequency)
    lfo.start()
    ctx.current = context
    master.current = out
    analyser.current = an
  }

  const toggle = async () => {
    if (!ctx.current) build()
    const context = ctx.current!
    const next = !on
    if (next) await context.resume()
    master.current!.gain.setTargetAtTime(next ? 0.55 : 0, context.currentTime, 0.4)
    setOn(next)
  }

  useEffect(() => {
    if (!on) {
      bars.current.forEach((b) => b && (b.style.transform = ""))
      return
    }
    let frame = 0
    const data = new Uint8Array(32)
    const loop = () => {
      analyser.current?.getByteFrequencyData(data)
      bars.current.forEach((b, i) => {
        if (b) b.style.transform = `scaleY(${0.25 + (data[i * 2 + 1] / 255) * 1.1})`
      })
      frame = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(frame)
  }, [on])

  useEffect(() => () => void ctx.current?.close(), [])

  return (
    <button type="button" className={`lx-audio ${on ? "is-on" : ""}`} onClick={toggle} aria-pressed={on} aria-label={on ? "Mute ambient audio" : "Play ambient audio"}>
      <span className="lx-audio-bars" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} ref={(el) => { bars.current[i] = el }} />
        ))}
      </span>
      <span className="lx-audio-label">{on ? "AUDIO ON" : "AUDIO OFF"}</span>
    </button>
  )
}
