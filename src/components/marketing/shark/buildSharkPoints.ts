export type SharkCloud = {
  positions: Float32Array
  colors: Float32Array
}

const TEAL = [0, 0.38, 0.52]
const CYAN = [0.02, 0.58, 0.72]
const CORAL = [0.78, 0.4, 0.32]
const GLOW = [0.35, 0.78, 0.88]

function mix(a: number[], b: number[], t: number) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
}

function drawShark(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.moveTo(118, 168)
  ctx.bezierCurveTo(96, 128, 150, 96, 230, 92)
  ctx.bezierCurveTo(360, 84, 520, 98, 680, 118)
  ctx.bezierCurveTo(800, 134, 880, 150, 930, 168)
  ctx.bezierCurveTo(890, 176, 870, 186, 930, 196)
  ctx.bezierCurveTo(860, 214, 760, 236, 640, 248)
  ctx.bezierCurveTo(480, 264, 320, 258, 210, 228)
  ctx.bezierCurveTo(150, 210, 112, 192, 118, 168)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(300, 210)
  ctx.bezierCurveTo(280, 280, 340, 360, 470, 348)
  ctx.bezierCurveTo(420, 300, 360, 250, 320, 214)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(520, 118)
  ctx.bezierCurveTo(545, 48, 640, 46, 655, 124)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(900, 172)
  ctx.bezierCurveTo(970, 150, 1030, 90, 1065, 48)
  ctx.bezierCurveTo(1020, 110, 990, 155, 1035, 176)
  ctx.bezierCurveTo(995, 196, 1030, 250, 1070, 300)
  ctx.bezierCurveTo(1010, 250, 970, 214, 905, 196)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(430, 230)
  ctx.bezierCurveTo(445, 270, 500, 286, 530, 268)
  ctx.bezierCurveTo(500, 250, 460, 236, 430, 230)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = '#ff2040'
  ctx.beginPath()
  ctx.arc(168, 148, 7, 0, Math.PI * 2)
  ctx.fill()
}

function colorAt(x: number, y: number, eye: boolean) {
  if (eye) return GLOW
  const shoulder = x > 210 && x < 360 && Math.sin((x - 210) / 11) > 0.15
  const spot = Math.sin(x * 0.09) * Math.sin(y * 0.11 + x * 0.02) > 0.62
  if (spot && (Math.floor(x / 28) + Math.floor(y / 24)) % 6 === 0) return CORAL
  if (spot) return GLOW
  if (shoulder) return mix(CYAN, GLOW, 0.45)
  return y > 190 ? mix(TEAL, CYAN, 0.75) : mix(TEAL, CYAN, 0.25)
}

export function buildSharkPoints(count: number): SharkCloud {
  const width = 1120
  const height = 420
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) {
    return { positions: new Float32Array(count * 3), colors: new Float32Array(count * 3) }
  }

  drawShark(ctx)
  const pixels = ctx.getImageData(0, 0, width, height).data
  const hits: Array<[number, number, boolean]> = []
  const step = 2
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const index = (y * width + x) * 4
      if (pixels[index + 3] < 40) continue
      const eye = pixels[index] > 180 && pixels[index + 1] < 80
      hits.push([x, y, eye])
    }
  }

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const span = Math.max(1, hits.length)
  for (let i = 0; i < count; i += 1) {
    const hit = hits[Math.min(span - 1, Math.floor((i + 0.5) * (span / count)))]
    const [x, y, eye] = hit ?? [560, 180, false]
    const jitterX = ((i * 17) % 5) - 2
    const jitterY = ((i * 13) % 5) - 2
    positions[i * 3] = ((x + jitterX) / width - 0.46) * 1.85
    positions[i * 3 + 1] = (0.52 - (y + jitterY) / height) * 0.92
    positions[i * 3 + 2] = (((i * 29) % 100) / 100 - 0.5) * 0.16
    const color = colorAt(x, y, eye)
    colors[i * 3] = color[0]
    colors[i * 3 + 1] = color[1]
    colors[i * 3 + 2] = color[2]
  }

  return { positions, colors }
}
