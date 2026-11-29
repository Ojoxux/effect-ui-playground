import type { Item } from "./item.ts"
import { readingMap, stages } from "./reading-map.ts"

export type TabId = string

export interface Tab {
  readonly id: TabId
  readonly label: string
  readonly short: string
  readonly name: string
}

const twoDigits = (n: number): string => String(n).padStart(2, "0")

export const tabs: ReadonlyArray<Tab> = [
  { id: "all", label: "All books", short: "ALL", name: `${readingMap.length} books` },
  ...stages.map((stage) => ({
    id: stage.id,
    label: `${twoDigits(stage.number)} ${stage.name}`,
    short: twoDigits(stage.number),
    name: stage.name
  }))
]

export const tabOf = (raw: string | undefined): TabId =>
  tabs.some((tab) => tab.id === raw) ? raw! : "all"

export const itemsOf = (tab: TabId): ReadonlyArray<Item> =>
  tab === "all" ? readingMap : readingMap.filter((item) => item.stage === tab)

export const findItem = (id: string): Item | undefined => readingMap.find((item) => item.id === id)

export const resolveSelection = (tab: TabId, raw: string | undefined): Item | undefined => {
  const items = itemsOf(tab)
  return items.find((item) => item.id === raw) ?? items[0]
}

export const stepSelection = (tab: TabId, currentId: string, delta: -1 | 1): string => {
  const items = itemsOf(tab)
  const index = Math.max(0, items.findIndex((item) => item.id === currentId))
  const next = Math.min(items.length - 1, Math.max(0, index + delta))
  return items[next]?.id ?? currentId
}

export const numberOf = (item: Item): string => {
  const index = readingMap.findIndex((entry) => entry.id === item.id)
  return index === -1 ? "--" : twoDigits(index + 1)
}
