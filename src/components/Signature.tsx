import { useState } from 'react'

import { site } from '../site.ts'

const JOKES = [
  "There are only 10 types of people in this world... those who understand binary, and those who don't.",
  'If at first you don’t succeed; call it version 1.0.',
  'I would love to change the world, but they won’t give me the source code.',
  'Programmers are tools for converting caffeine into code.',
  'One of the best programming skills you can have is knowing when to walk away for awhile.',
  'Without requirements or design, programming is the art of adding bugs to an empty text file.',
]

/** Sign-off at the foot of every document: a randomly picked joke and a contact address. */
export function Signature() {
  const [joke] = useState(() => JOKES[Math.floor(Math.random() * JOKES.length)])

  return (
    <>
      <br />
      <hr />
      <br />
      <div className="signature">
        <p className="pc-joke">{joke}</p>
        <p>{site.email}</p>
      </div>
    </>
  )
}
