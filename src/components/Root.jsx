import React from 'react'
import Navber from './Navber'
import { Outlet } from 'react-router'

function Root() {
  return (
    
    <div>
      <Navber></Navber>
      <Outlet></Outlet>
    </div>
  )
}

export default Root