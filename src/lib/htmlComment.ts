import type { RefCallback } from 'react'

/**
 * JSX has no syntax for a comment that survives into the DOM. This returns a
 * ref callback that plants a real HTML comment right after the element it is
 * attached to, and removes it again when that element goes away.
 *
 * Create it once at module scope so the ref stays stable between renders.
 */
export function commentAfter(text: string): RefCallback<Element> {
  return (element) => {
    if (!element) return
    const comment = document.createComment(` ${text} `)
    element.after(comment)
    return () => comment.remove()
  }
}
