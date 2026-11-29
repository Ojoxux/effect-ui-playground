import type { Item, Source } from "./item.ts"
import { stages } from "./reading-map.ts"

const sourceColors: Record<Source, string> = {
  official: "#111827"
}

export const sourceLabels: Record<Source, string> = {
  official: "Docs"
}

export const spineColorOf = (item: Item): string =>
  stages.find((stage) => stage.id === item.stage)?.color ?? sourceColors[item.source]

export const bodyPalette: ReadonlyArray<string> = [
  "#1c1917",
  "#292524",
  "#171717",
  "#262626",
  "#44403c",
  "#211f1d",
  "#e7e5e4",
  "#33302d"
]

const numberOfText = (text: string): number => {
  let hash = 0
  for (const char of text) hash = (hash * 31 + char.codePointAt(0)!) >>> 0
  return hash
}

export const bodyColorOf = (item: Item): string => bodyPalette[numberOfText(item.id) % bodyPalette.length]!

export const textColorOn = (hex: string): "#111111" | "#ffffff" => {
  const value = Number.parseInt(hex.slice(1), 16)
  const r = (value >> 16) & 0xff
  const g = (value >> 8) & 0xff
  const b = value & 0xff
  const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return brightness > 0.6 ? "#111111" : "#ffffff"
}

export const clampText = (text: string, max: number): string => {
  const chars = Array.from(text)
  return chars.length <= max ? text : chars.slice(0, max - 1).join("") + "…"
}
