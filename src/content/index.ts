import type { ComponentType } from 'react'

import About from './About.tsx'
import Cursor from './Cursor.tsx'
import NotFound from './NotFound.tsx'
import Readme from './Readme.tsx'
import SkillSet from './SkillSet.tsx'
import { desktopPageInfo, notFoundInfo, postInfo, type PageInfo, type PostInfo } from './sitemap.ts'

export { tagPath, tags } from './sitemap.ts'

/** Something that opens in a document window on top of the explorer. */
export type DocumentPage = PageInfo & { Content: ComponentType }

/** A file in the explorer's (C:) drive. */
export type Post = PostInfo & { Content: ComponentType }

type PagePath = (typeof postInfo | typeof desktopPageInfo)[number]['path'] | typeof notFoundInfo.path

// What each page in the sitemap shows. A page added there without an entry here is a type error.
const content: Record<PagePath, ComponentType> = {
  '/dennis-xiao/skillset/': SkillSet,
  '/dennis-xiao/README/': Readme,
  '/desktop/about': About,
  '/desktop/cursor': Cursor,
  '/404.html': NotFound,
}

export const posts: Post[] = postInfo.map((info) => ({ ...info, Content: content[info.path] }))

export const desktopPages: DocumentPage[] = desktopPageInfo.map((info) => ({ ...info, Content: content[info.path] }))

export const notFoundPage: DocumentPage = { ...notFoundInfo, Content: content[notFoundInfo.path] }
