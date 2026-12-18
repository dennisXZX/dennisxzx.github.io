/*
 * Where every page lives, as plain data with no React in it.
 *
 * The app builds its windows from this (see index.ts, which pairs each page
 * with what it shows). The build reads it too: GitHub Pages serves files, not
 * routes, so vite.config.ts writes a file for every URL listed here.
 */

export interface PageInfo {
  /** Shown in the document window's title bar and the browser tab. */
  title: string
  path: string
  /** Stamp the window's menu bar with today's date. */
  dated?: boolean
}

export interface PostInfo extends PageInfo {
  /** The folder under (C:) this post is filed in. */
  tag: string
}

/** The files on the (C:) drive, in the order the explorer lists them. */
export const postInfo = [
  { title: 'Skill Set', path: '/dennis-xiao/skillset/', tag: 'skills', dated: true },
  { title: 'README', path: '/dennis-xiao/README/', tag: 'life', dated: true },
] as const satisfies readonly PostInfo[]

/** Pages opened from the desktop shortcuts rather than from the explorer. */
export const desktopPageInfo = [
  { title: 'me', path: '/desktop/about' },
  { title: 'me', path: '/desktop/cursor' },
] as const satisfies readonly PageInfo[]

export const notFoundInfo = { title: '404...', path: '/404.html' } as const satisfies PageInfo

/** The folders under (C:), alphabetical. */
export const tags: string[] = [...new Set(postInfo.map((post) => post.tag))].sort()

export const tagPath = (tag: string) => `/tag/${tag}/`

/** Every URL that answers with a page. Anything else gets the 404 page. */
export const pagePaths: string[] = [
  '/',
  ...tags.map(tagPath),
  ...postInfo.map((post) => post.path),
  ...desktopPageInfo.map((page) => page.path),
]
