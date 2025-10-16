import React from 'react'
import child2 from './child2'

const child1 = (props) => {
  return (
    <div>
      <child2 {...props}/>
    </div>
  )
}

export default child1
