import { Link } from 'react-router-dom'

import cursorIcon from '../assets/img/cursor.svg'
import myComputerIcon from '../assets/img/win95.gif'

/** The icons sitting on the desktop, top left. Only shown on wide screens. */
export function DesktopShortcuts() {
  return (
    <div className="short-cut-wrapper">
      <div className="my-pc">
        <Link to="/desktop/about">
          <div><img src={myComputerIcon} alt="" /></div>
          <div className="my-pc-text">My Computer</div>
        </Link>
      </div>

      <div className="cursor">
        <Link to="/desktop/cursor">
          <div><img src={cursorIcon} alt="" /></div>
          <div className="cursor-text">Cursor</div>
        </Link>
      </div>
    </div>
  )
}
