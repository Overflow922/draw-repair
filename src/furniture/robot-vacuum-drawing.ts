import { arc, closed, roundedRect, type ItemDrawingFn } from "./item-drawing"

export const robotVacuumDrawing: ItemDrawingFn = ({ widthCm: w, lengthCm: l }, forcedScale) => {
  const k = Math.min(forcedScale ?? 1, w / 35, l / 42.5)
  const dock = 7.5 * k
  const x = w / 2
  const ry = (l - dock) / 2
  const y = dock + ry
  const bumper = 1.5 * k
  const bodyArc = (inset: number, end: number) =>
    arc(0, 0, 1, 180, end).map((p) => ({ x: x + (x - inset) * p.x, y: y + (ry - inset) * p.y }))
  const lidar = (r: number) => closed(arc(x, y + 6 * k, r * k, 0, 360).slice(0, -1))

  return {
    outline: roundedRect(0, 0, w, l, 0),
    lines: [
      closed(roundedRect(x - 11 * k, 0, 22 * k, dock, k)),
      [{ x: x - 9 * k, y: 5 * k }, { x: x + 9 * k, y: 5 * k }],
      closed(bodyArc(0, 540).slice(0, -1)),
      closed(bodyArc(bumper, 360)),
      lidar(4),
      lidar(3),
      closed(roundedRect(x - 3 * k, y - 10 * k, 6 * k, 3 * k, 1.5 * k)),
      [{ x, y: y - 10 * k }, { x, y: y - 7 * k }],
    ],
  }
}
