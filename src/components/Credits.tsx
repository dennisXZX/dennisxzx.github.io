import { useState } from 'react'

import { useKeyChord } from '../hooks/useKeyChord.ts'

const SECRET_CHORD = ['d', 'm', 's'] as const

/** Easter egg: hold D, M and S together to roll the credits; click anywhere to close them. */
export function Credits() {
  const [rolling, setRolling] = useState(false)

  useKeyChord(SECRET_CHORD, () => setRolling(true))

  return (
    <div
      id="credits-wrapper"
      style={{ display: rolling ? 'block' : undefined }}
      onClick={() => setRolling(false)}
    >
      <div className="movie-credit">
        <div className="movie">The Computer Programmer's Poem - Longest Poem ever written</div>
        <div className="name"></div>
        <div className="job">Line 1: Reading poetry is a lot of fun</div>
        <div className="name"></div>
        <div className="job">Line 2: Now go back to line number one</div>
        <div className="name"></div>
        <div className="name"></div>
        <div className="movie">The End</div>
      </div>
    </div>
  )
}
