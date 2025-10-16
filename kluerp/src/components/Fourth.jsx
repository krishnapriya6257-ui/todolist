import React, { useState,useEffect } from 'react'

const Fourth = () => {
    const[x,setX]=useState(100);
  return (
    <div>
      <p>{x}</p>
    </div>
  )
}

export default Fourth
