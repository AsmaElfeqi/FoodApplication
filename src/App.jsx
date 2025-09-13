import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@fortawesome/fontawesome-free/css/all.css'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AuthLayout from './modules/shared/Components/AuthLayout/AuthLayout'
import ResetPass from './modules/Authentication/components/ResetPass/ResetPass'
import ForgetPass from './modules/Authentication/components/ForgetPass/ForgetPass'
import MasterLayout from './modules/shared/Components/MasterLayout/MasterLayout'
import DashBoard from './modules/Dasboard/Components/DashBoard'
import FavList from './modules/Favourites/Components/FavList'
import VerifyAccount from './modules/Authentication/components/VerifyAccount/VerifyAccount'
import ReceipesData from './modules/Receipes/Components/ReceipesData/ReceipesData'
import Receipes from './modules/Receipes/Components/Receipes/Receipes'
import UsersList from './modules/Users/Components/UsersList'
import CategoriesList from './modules/Categories/Components/CategoriesList/CategoriesList'
import Register from './modules/Authentication/components/Register/Register'
import Login from './modules/Authentication/components/Login/Login'
import NotFound from './modules/shared/Components/NotFound/NotFound'


function App() {
const routes = createBrowserRouter([
  {
  path:'',
  element:<AuthLayout/>,
  errorElement:<NotFound/>,
  children:[
  {index:true,element:<Login/>},
  {path:'login',element:<Login/>},
  {path:'reset-pass',element:<ResetPass/>},
  {path:'register',element:<Register/>},
  {path:'forget-Pass',element:<ForgetPass/>},
  {path:'verify-account',element:<VerifyAccount/>},
  ]
 },
 {
  path:'DashBoard',
  element:<MasterLayout/>,
  errorElement:<NotFound/>,
  children:[
  {index:true,element:<DashBoard/>},
  {path:'Favourites',element:<FavList/>},
  {path:'ReceipesData',element:<ReceipesData/>},
  {path:'Receipes',element:<Receipes/>},
  {path:'CategoriesList',element:<CategoriesList/>},
  {path:'Users',element:<UsersList/>},
  ]
}])


  return (
    <>  
       <RouterProvider router={routes} />
    </>
  )
}

export default App
