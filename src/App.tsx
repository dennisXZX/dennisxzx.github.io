import { Route, Routes, useLocation } from 'react-router-dom'

import { Desktop } from './components/Desktop.tsx'
import { desktopPages, notFoundPage, posts, tagPath, tags } from './content/index.ts'

export default function App() {
  const location = useLocation()

  /*
   * The original site was multi-page: every click was a full page load that put
   * the desktop back in its starting state (windows back on their hinges, blue
   * screen gone, a fresh joke in the signature). Keying the routes by
   * navigation gives each visit a fresh desktop in the same way.
   */
  return (
    <Routes location={location} key={location.key}>
      <Route path="/" element={<Desktop />} />

      {tags.map((tag) => (
        <Route key={tag} path={tagPath(tag)} element={<Desktop tag={tag} />} />
      ))}

      {[...posts, ...desktopPages].map((page) => (
        <Route key={page.path} path={page.path} element={<Desktop page={page} />} />
      ))}

      <Route path="*" element={<Desktop page={notFoundPage} />} />
    </Routes>
  )
}
