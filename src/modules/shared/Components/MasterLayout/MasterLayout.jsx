import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBar from '../SideBar/SideBar'
import NavBar from '../NavBar/NavBar'
import Header from '../Header/Header'

export default function MasterLayout() {
  return (
    <>
<div className="d-flex">
    <div className="w-25">
        <SideBar/>
    </div>
    
    <div>
        <NavBar/>
        <Header/>
        <Outlet/>
    </div>
</div>
 </>
  )
}
