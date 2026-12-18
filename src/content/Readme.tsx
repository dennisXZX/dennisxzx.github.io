import questionButton from '../assets/img/question-button.jpg'
import { commentAfter } from '../lib/htmlComment.ts'

// One of the page's hidden secrets: a hint left in the markup for whoever inspects it.
const hiddenHint = commentAfter(
  "Oh~ you found the scrambled message? It's encoded using an ancient cryptography. Good luck!",
)

export default function Readme() {
  return (
    <>
      <h1 id="hello-world-v-ybir-wninfpevcg">
        Hello World! <span style={{ color: '#fff8ff' }}>V ybir Wninfpevcg</span>
      </h1>

      <p>As a starter, check the console for a surprise!</p>

      <p>
        Click <img src={questionButton} alt="question mark button" style={{ width: 17, height: 17 }} /> for even a bigger one!
      </p>

      <p>Try press “D”, “M” and “S” on your keyboard at the same time?</p>

      <p ref={hiddenHint}>
        Can you discover more hidden secrets? (Actually there is one more right inside this window. 😉)
      </p>
    </>
  )
}
