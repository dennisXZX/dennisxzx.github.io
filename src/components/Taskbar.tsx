import windowsLogo from '../assets/img/windows.gif'
import { useClock } from '../hooks/useClock.ts'

interface TaskbarProps {
  startPressed: boolean
  onStart: () => void
}

export function Taskbar({ startPressed, onStart }: TaskbarProps) {
  const time = useClock()

  return (
    <div className="taskbar">
      <div className={startPressed ? 'start startClicked' : 'start startNotclicked'} onClick={onStart}>
        <img src={windowsLogo} alt="" />Start
      </div>
      <div className="time">{time}</div>
    </div>
  )
}
