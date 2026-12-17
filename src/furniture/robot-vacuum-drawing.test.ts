import { expect, it } from "vitest"
import { robotVacuumDrawing } from "./robot-vacuum-drawing"

it.each([1, 0.5])("робот и станция соприкасаются, масштаб %s", (k) => {
  const { lines } = robotVacuumDrawing({ widthCm: 35 * k, lengthCm: 42.5 * k })
  const bounds = lines.map((line) => {
    const xs = line.map((p) => p.x)
    const ys = line.map((p) => p.y)
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
  })
  expect(bounds).toEqual([
    [6.5, 0, 28.5, 7.5], [8.5, 5, 26.5, 5], [0, 7.5, 35, 42.5], [1.5, 9, 33.5, 25],
    [13.5, 27, 21.5, 35], [14.5, 28, 20.5, 34], [14.5, 15, 20.5, 18], [17.5, 15, 17.5, 18],
  ].map((box) => box.map((v) => expect.closeTo(v * k, 9))))
})
