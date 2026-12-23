import React from 'react'
import MacWindows from './MacWindow'
import "./resume.scss"

const Resume = ({ windowName, windowsState, setWindowsState }) => {
  return (
    <MacWindows windowName ={windowName} setWindowsState={setWindowsState}>
        <div className="resume-window">
            <iframe
              src="/resume.pdf#toolbar=0&navpanes=0"
              title="My Resume"
            />
        </div>
    </MacWindows>
  )
}

export default Resume
