import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

import fileIcon from '../assets/img/file.png'
import { Signature } from './Signature.tsx'

/** Widths applied by the maximise / minimise buttons; until one is clicked the stylesheet decides. */
interface WindowSize {
  window: string
  body: string
}

/** The buttons only resize the window on screens wider than this. */
const RESIZABLE_ABOVE = 900

function maximisedSize(): WindowSize {
  const viewport = window.innerWidth
  return { window: `${viewport * 0.9}px`, body: viewport < 1400 ? '99%' : '99.4%' }
}

const MINIMISED_SIZE: WindowSize = { window: '800px', body: '98.5%' }

interface DocumentWindowProps {
  title: string
  /** Stamp the menu bar with today's date. */
  dated?: boolean
  children: ReactNode
}

/** The window a file opens in: title bar with window buttons, a date bar, then the scrolling document. */
export function DocumentWindow({ title, dated = false, children }: DocumentWindowProps) {
  const [size, setSize] = useState<WindowSize | null>(null)

  const resizeTo = (next: () => WindowSize) => {
    if (window.innerWidth > RESIZABLE_ABOVE) setSize(next())
  }

  return (
    <div className="content" style={{ width: size?.window }}>
      <div className="post_title">
        <img src={fileIcon} alt="" />
        <h1>{title}</h1>
        <Link to="/">
          <div className="btn"><span className="fa fa-times"></span></div>
        </Link>
        <div className="btn btn_max" onClick={() => resizeTo(maximisedSize)}>
          <span className="fa fa-window-maximize"></span>
        </div>
        <div className="btn btn_min" onClick={() => resizeTo(() => MINIMISED_SIZE)}>
          <span className="fa fa-window-minimize"></span>
        </div>
      </div>

      <ul className="topbar">
        <li>{dated && <span id="dynamic-date">{formatToday()}</span>}</li>
      </ul>

      <div className="post_content" style={{ width: size?.body }}>
        {children}
        <Signature />
      </div>
    </div>
  )
}

function formatToday(): string {
  return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
