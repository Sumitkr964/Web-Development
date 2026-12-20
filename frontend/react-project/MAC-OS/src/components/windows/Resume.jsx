import React from 'react'
import MacWindows from './MacWindow'
import "./resume.scss"

const Resume = () => {
  return (
    <MacWindows>
        <div className="resume-window">
            <iframe src='/resume.pdf' style={{ border: "none" }} ></iframe>
        </div>
    </MacWindows>
  )
}

export default Resume
