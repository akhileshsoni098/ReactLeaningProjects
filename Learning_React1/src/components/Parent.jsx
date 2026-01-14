import React from 'react'
import Child from './Child'

const Parent = (props) => {
    console.log(props)
  return (
    <div>
        <Child name={props.name}/>
    </div>
  )
}

export default Parent