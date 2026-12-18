import { Fragment } from 'react'
import { Link } from 'react-router-dom'

import diskIcon from '../assets/img/disk.png'
import fileIcon from '../assets/img/file.ico'
import folderIcon from '../assets/img/folder.ico'
import myComputerIcon from '../assets/img/mycomputer.png'
import { tagPath, tags, type Post } from '../content/index.ts'
import { site } from '../site.ts'

interface ExplorerWindowProps {
  /** Title-bar text: the PC's name, or the folder being browsed. */
  heading: string
  /** The files shown in the right-hand pane. */
  files: Post[]
  /** An inactive window (one with a document open over it) gets a grey title bar. */
  active: boolean
  /** Set once the "?" button has been clicked: the window swings off its hinge and drops. */
  unhinged: boolean
  onHelp: () => void
}

/*
 * The panes and their items are laid out as inline blocks, so the single spaces
 * between them ({' '}) are part of the layout — don't tidy them away.
 */
export function ExplorerWindow({ heading, files, active, unhinged, onHelp }: ExplorerWindowProps) {
  return (
    <div className={unhinged ? 'wrapper animated hinge' : 'wrapper'}>
      <div className={active ? 'default_title' : 'default_title inactive'}>
        <img src={myComputerIcon} alt="" />
        <h1>{heading}</h1>
        <div className="btn btn_question" onClick={onHelp}>
          <span className="fa fa-question"></span>
        </div>
      </div>

      <ul className="topbar">
        <Link to="/desktop/about"><li><u>A</u>bout</li></Link>{' '}
        <a href={site.github} target="_blank"><li><u>G</u>ithub</li></a>{' '}
        <a href={site.linkedin} target="_blank"><li><u>L</u>inkedin</li></a>
      </ul>

      <div className="tag_list">
        <ul id="tag-list">
          <li>
            <Link to="/"><img src={diskIcon} alt="" />(C:)</Link>
            <ul>
              {tags.map((tag) => (
                <li key={tag}>
                  <Link to={tagPath(tag)} title={tag}><img src={folderIcon} alt="" />{tag}</Link>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>{' '}
      <div className="post_list">
        <ul>
          {files.map((file) => (
            <Fragment key={file.path}>
              <li>
                <Link to={file.path} title={file.title}>
                  <img src={fileIcon} title={file.title} alt="" />{file.title}
                </Link>
              </li>{' '}
            </Fragment>
          ))}
        </ul>
      </div>

      <div className="post_total">
        <div className="left">{`${files.length} object(s)`}</div>{' '}
        <div className="right">&nbsp;</div>
      </div>
    </div>
  )
}
