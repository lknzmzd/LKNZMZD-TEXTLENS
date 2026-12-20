import { useEffect, useRef } from 'react'

// Procedural spot illustration for the sample article only.
function paint(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  let seed = 127
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const W = 1100,
    H = 353
  ctx.scale(canvas.width / W, canvas.height / H)
  const sky = ctx.createLinearGradient(0, 0, 0, H)
  sky.addColorStop(0, '#a4cbc4')
  sky.addColorStop(0.46, '#ffdea7')
  sky.addColorStop(0.9, '#ffbf90')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, W, H)
  const glow = ctx.createRadialGradient(716, 122, 10, 716, 122, 350)
  glow.addColorStop(0, '#ffce87')
  glow.addColorStop(0.5, '#ffdfae85')
  glow.addColorStop(1, '#ffdfae00')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = '#fffae0'
  ctx.beginPath()
  ctx.arc(716, 119, 63, 0, 2 * Math.PI)
  ctx.fill()
  for (let n = 0; n < 21; n++) {
    ctx.fillStyle = 'rgba(255,244,204,' + (rnd() * 0.17 + 0.05) + ')'
    const x = rnd() * W,
      y = rnd() * 120 + 36
    ctx.beginPath()
    ctx.ellipse(x, y, 30 + rnd() * 170, 1 + rnd() * 3, -0.03, 0, 7)
    ctx.fill()
  }
  function tree(x: number, y: number, h: number, c: string) {
    const w = h * (0.1 + 0.08 * rnd())
    ctx.fillStyle = c
    ctx.fillRect(x - w * 0.043, y - h * 0.9, w * 0.086, h)
    for (const sign of [-1, 1]) {
      ctx.beginPath()
      ctx.moveTo(x, y - h)
      for (let j = 1; j <= 16; j++) {
        const u = j / 18,
          dx = w * (0.3 + 0.95 * u) * (0.4 + rnd() * 0.65) * sign
        ctx.lineTo(x + dx, y - h + h * u)
        ctx.lineTo(x + dx * 0.44, y - h + h * (u - 0.025))
        ctx.lineTo(x + dx * 0.71, y - h + h * (u + 0.019))
        ctx.lineTo(x + dx * 0.18, y - h + h * (u - 0.035))
      }
      ctx.lineTo(x, y - h * 0.1)
      ctx.fill()
    }
  }
  const layers: [number[], string, number][] = [
    [[70, 98, 63, 93, 135, 105, 154, 124, 145, 111, 135, 80, 95, 52], '#b0bfa5', 0],
    [[105, 111, 148, 133, 158, 174, 162, 183, 162, 161, 142, 135, 102, 109], '#81aea0', 5],
    [[109, 145, 151, 194, 172, 212, 220, 218, 191, 187, 154, 161, 126, 126], '#569d94', 10],
    [[145, 168, 177, 204, 238, 232, 264, 224, 210, 183, 176, 141, 174, 157], '#3e827e', 14],
    [[162, 192, 226, 217, 264, 269, 282, 277, 242, 223, 227, 214, 177, 174], '#216e6d', 26],
    [[210, 215, 258, 283, 278, 313, 302, 306, 265, 280, 248, 249, 193, 201], '#105052', 42],
    [[229, 257, 312, 300, 342, 350, 380, 344, 316, 291, 300, 256, 255, 225], '#073e43', 65],
    [[287, 316, 330, 354, 383, 371, 396, 364, 348, 344, 335, 315, 285, 249], '#052f36', 80],
  ]
  for (const [k, [levels, color, size]] of layers.entries()) {
    const profile: number[] = []
    let noise = 0
    for (let i = 0; i <= W; i++) {
      const t = (i / W) * (levels.length - 1)
      noise = noise * 0.955 + (rnd() - 0.5) * 2.9
      profile[i] =
        levels[Math.floor(t)] * (1 - (t % 1)) +
        levels[Math.ceil(t)] * (t % 1) +
        noise +
        Math.sin(i * 0.05 + k) * 2
    }
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(0, H)
    for (let i = 0; i <= W; i++) ctx.lineTo(i, profile[i])
    ctx.lineTo(W, H)
    ctx.closePath()
    ctx.fill()
    if (size)
      for (let i = 0; i < W; i += 1 + Math.floor(rnd() * size * 0.1)) {
        tree(i, profile[i] + 4, 4 + (0.15 + Math.pow(rnd(), 2) * 0.85) * size, color)
      }
    if (k > 0 && k < 6) {
      const f = ctx.createLinearGradient(0, 118 + k * 29, 0, 217 + k * 29)
      f.addColorStop(0, '#ffefd000')
      f.addColorStop(0.9, '#ffe9c54a')
      ctx.fillStyle = f
      ctx.fillRect(0, 108 + k * 29, W, H)
    }
  }
  for (const [x, h] of [
    [15, 248],
    [48, 169],
    [90, 200],
    [130, 144],
    [178, 111],
    [218, 102],
    [904, 96],
    [971, 128],
    [1015, 196],
    [1058, 151],
    [1091, 235],
  ])
    tree(x, H + 20, h, '#052e34')
  ctx.strokeStyle = '#17494c'
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  for (const [x, y, w] of [
    [440, 69, 11],
    [475, 60, 8],
    [489, 78, 6],
    [395, 54, 6],
    [420, 44, 5],
  ]) {
    ctx.beginPath()
    ctx.moveTo(x - w, y - 4)
    ctx.quadraticCurveTo(x - 3, y - 3, x, y + 2)
    ctx.quadraticCurveTo(x + 3, y - 3, x + w, y - 5)
    ctx.stroke()
  }
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height)
  for (let i = 0; i < data.data.length; i += 4) {
    const noise = (rnd() - 0.5) * 20
    for (let c = 0; c < 3; c++) data.data[i + c] += noise
  }
  ctx.putImageData(data, 0, 0)
}
export function Landscape() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    paint(ref.current!)
  }, [])
  return (
    <canvas
      width="2200"
      height="706"
      role="img"
      aria-label="At sunrise, layers of evergreen forest frame a misty mountain valley."
      ref={ref}
    />
  )
}
