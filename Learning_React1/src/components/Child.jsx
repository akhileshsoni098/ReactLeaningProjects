import React from 'react'
import GrandChild from './grandChild'

const Child = (props) => {
  return (
    <div>
        <GrandChild name={props.name}/>
    </div>
  )
}

export default Child