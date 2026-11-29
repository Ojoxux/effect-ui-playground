import { Mount } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import { Effect, Stream } from "effect"

const followCursor = (cursor: HTMLElement): (() => void) => {
  // .shelf の中だと transform が position: fixed を閉じ込める
  const area = cursor.parentElement?.querySelector<HTMLElement>(".shelf")
  if (area === null || area === undefined || !matchMedia("(pointer: fine)").matches) {
    return () => {}
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
  let x = 0
  let y = 0
  let targetX = 0
  let targetY = 0
  let tiltX = 0
  let tiltY = 0
  let targetTiltX = 0
  let targetTiltY = 0
  let frame = 0
  let last = 0
  let inside = false

  const approach = (from: number, to: number, rate: number, dt: number) =>
    reduced ? to : from + (to - from) * (1 - Math.exp(-rate * dt))

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    x = approach(x, targetX, 15, dt)
    y = approach(y, targetY, 15, dt)
    tiltX = approach(tiltX, targetTiltX, 7, dt)
    tiltY = approach(tiltY, targetTiltY, 7, dt)
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
    area.style.setProperty("--tilt-x", `${tiltX.toFixed(3)}deg`)
    area.style.setProperty("--tilt-y", `${tiltY.toFixed(3)}deg`)
    const moving = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.1 ||
      Math.abs(targetTiltX - tiltX) + Math.abs(targetTiltY - tiltY) > 0.01
    frame = moving ? requestAnimationFrame(tick) : 0
  }

  const start = () => {
    if (frame !== 0) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const aimTilt = (event: PointerEvent, onCover: boolean) => {
    const cover = area.querySelector(".book--selected .book-cover")?.getBoundingClientRect()
    if (reduced) {
      targetTiltX = 0
      targetTiltY = 0
    } else if (onCover && cover !== undefined) {
      const clamp = (v: number) => Math.max(-1, Math.min(1, v))
      targetTiltY = clamp((event.clientX - (cover.left + cover.width / 2)) / (cover.width / 2)) * 9
      targetTiltX = -clamp((event.clientY - (cover.top + cover.height / 2)) / (cover.height / 2)) * 6
    } else {
      const shelf = area.getBoundingClientRect()
      targetTiltY = (event.clientX - (shelf.left + shelf.width / 2)) / shelf.width * 5
      targetTiltX = 0
    }
  }

  const onMove = (event: PointerEvent) => {
    targetX = event.clientX
    targetY = event.clientY
    if (!inside) {
      x = targetX
      y = targetY
      inside = true
      cursor.classList.add("is-on")
    }
    const book = event.target instanceof Element ? event.target.closest(".book") : null
    const selected = book?.classList.contains("book--selected") ?? false
    cursor.classList.toggle("is-open", selected)
    cursor.classList.toggle("is-spine", book !== null && !selected)
    aimTilt(event, selected)
    start()
  }

  const onLeave = () => {
    inside = false
    targetTiltX = 0
    targetTiltY = 0
    cursor.classList.remove("is-on", "is-open", "is-spine")
    start()
  }

  area.addEventListener("pointermove", onMove)
  area.addEventListener("pointerleave", onLeave)
  return () => {
    area.removeEventListener("pointermove", onMove)
    area.removeEventListener("pointerleave", onLeave)
    cancelAnimationFrame(frame)
  }
}

export const FollowCursor = Mount.makeStream(
  "FollowCursor",
  { args: {} },
  (node: HTMLElement) =>
    Stream.callback<never>(() =>
      Effect.acquireRelease(
        Effect.sync(() => followCursor(node)),
        (stop) => Effect.sync(stop)
      ).pipe(Effect.asVoid)
    )
)

export const ShelfCursor = <M>(h: Html.H<M>) =>
  h.div.class("shelf-cursor").attr("aria-hidden", "true").onMount(FollowCursor({})).children(
    h.span.class("shelf-cursor-ring"),
    h.span.class("shelf-cursor-dot"),
    h.span.class("shelf-cursor-label").children("Open")
  )
