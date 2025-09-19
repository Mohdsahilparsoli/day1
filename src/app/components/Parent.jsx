"use client"
import React, { useState } from 'react'
import Child from './Child'

const Parent = () => {
    const [name,updatename]=useState("Sahil")
  return (
  <>
 <h1> my name is {name}</h1>
 <Child name={name} fun={updatename}/>
  </>
  )
}

export default Parent
