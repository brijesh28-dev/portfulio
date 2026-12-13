import { afterEach, describe, expect, it } from 'vitest'
import {
  attachPointerListeners,
  isSculptureInteractionTarget,
  pointerState,
  resetPointerState,
} from '@/experience/input/pointerState'

describe('pointerState (BUG-008 & BUG-009)', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    resetPointerState()
  })

  it('ignores navigation, buttons, and UI controls outside sculpture zone (BUG-008)', () => {
    document.body.innerHTML = `
      <header><a id="nav-link" href="/">Home</a></header>
      <main>
        <div data-sculpture-ignore="true"><button id="ui-btn">Click</button></div>
        <div data-sculpture-zone="true" id="zone"></div>
      </main>
    `

    expect(isSculptureInteractionTarget(document.getElementById('nav-link'))).toBe(false)
    expect(isSculptureInteractionTarget(document.getElementById('ui-btn'))).toBe(false)
    expect(isSculptureInteractionTarget(document.getElementById('zone'))).toBe(true)
  })

  it('resets pointer and drag state on pointercancel and window blur (BUG-009)', () => {
    const detach = attachPointerListeners()
    pointerState.active = true
    pointerState.isDown = true
    pointerState.dragX = 0.6
    pointerState.vx = 1.2

    window.dispatchEvent(new Event('pointercancel'))
    expect(pointerState.active).toBe(false)
    expect(pointerState.isDown).toBe(false)
    expect(pointerState.dragX).toBe(0)
    expect(pointerState.vx).toBe(0)

    pointerState.active = true
    pointerState.isDown = true
    pointerState.dragY = -0.4

    window.dispatchEvent(new Event('blur'))
    expect(pointerState.active).toBe(false)
    expect(pointerState.isDown).toBe(false)
    expect(pointerState.dragY).toBe(0)

    detach()
  })
})
