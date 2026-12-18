import { useEffect, useEffectEvent } from 'react'

/**
 * Calls `onChord` whenever every key in `keys` is held down at the same time.
 * Keys are matched case-insensitively against `KeyboardEvent.key`. Pass a
 * stable `keys` array (e.g. a module-level constant).
 */
export function useKeyChord(keys: readonly string[], onChord: () => void) {
  const fire = useEffectEvent(onChord)

  useEffect(() => {
    const wanted = keys.map((key) => key.toLowerCase())
    const held = new Set<string>()

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key?.toLowerCase()
      if (!wanted.includes(key)) return

      held.add(key)
      if (wanted.every((wantedKey) => held.has(wantedKey))) fire()
    }
    const onKeyUp = (event: KeyboardEvent) => held.delete(event.key?.toLowerCase())
    // A key released while the window is unfocused never reports its keyup.
    const onBlur = () => held.clear()

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [keys])
}
