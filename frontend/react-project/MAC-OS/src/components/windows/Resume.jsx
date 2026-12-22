import React from 'react'
import MacWindows from './MacWindow'
import "./resume.scss"

const Resume = ({windowName, setWindowsState}) => {
  return (
    <MacWindows windowsState ={windowsState} setWindowsState={setWindowsState}>
        <div className="resume-window">
            <iframe src='/resume.pdf' style={{ border: "none" }} ></iframe>
        </div>
    </MacWindows>
  )
}

export default Resume
