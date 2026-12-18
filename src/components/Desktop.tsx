import { useState } from 'react'

import { posts, type DocumentPage } from '../content/index.ts'
import { useDocumentTitle } from '../hooks/useDocumentTitle.ts'
import { site } from '../site.ts'
import { BlueScreen } from './BlueScreen.tsx'
import { Credits } from './Credits.tsx'
import { DesktopShortcuts } from './DesktopShortcuts.tsx'
import { DocumentWindow } from './DocumentWindow.tsx'
import { ExplorerWindow } from './ExplorerWindow.tsx'
import { Taskbar } from './Taskbar.tsx'

interface DesktopProps {
  /** Browse a single folder of (C:) instead of the whole drive. */
  tag?: string
  /** A page to open in a document window over the explorer. */
  page?: DocumentPage
}

/** The whole screen: desktop icons, the explorer, an optional open document, and the taskbar. */
export function Desktop({ tag, page }: DesktopProps) {
  // Clicking the explorer's "?" button sends it crashing off the screen, taking any open document with it.
  const [unhinged, setUnhinged] = useState(false)
  // Clicking Start is fatal, as it sometimes was.
  const [crashed, setCrashed] = useState(false)

  useDocumentTitle(page?.title ?? site.name)

  const files = tag ? posts.filter((post) => post.tag === tag) : posts

  return (
    <>
      <DesktopShortcuts />

      <ExplorerWindow
        heading={tag ?? site.name}
        files={files}
        active={!page}
        unhinged={unhinged}
        onHelp={() => setUnhinged(true)}
      />

      {page && !unhinged && (
        <DocumentWindow title={page.title} dated={page.dated}>
          <page.Content />
        </DocumentWindow>
      )}

      <Taskbar startPressed={crashed} onStart={() => setCrashed(true)} />

      <div className="copy-right-issue">
        <div>Windows 95</div>
        <div>Build 0626</div>
        <div>This copy of Windows is not genuine</div>
      </div>

      <BlueScreen visible={crashed} />
      <Credits />
    </>
  )
}
