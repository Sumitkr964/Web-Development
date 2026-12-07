import React from 'react'

const Washrooom = (props) => {  
  return (
    <div className={`wash ${props.user}`}>
        {props.user} Washroom
    </div>
  )
}

export default Washrooom
