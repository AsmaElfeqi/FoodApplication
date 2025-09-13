
import React from 'react'
import logo from '../../../../assets/images/logo.jpg'
import { useForm } from 'react-hook-form'
import { Link } from "react-router-dom";
import axios from "axios";


export default function Login() {

const { register, handleSubmit, formState: { errors } } = useForm();

const onSubmit = async(data)=> {
  console.log(data); // email + password
  try
  {
      let respose = await axios.post("https://upskilling-egypt.com:3006/api/v1/Users/Login",data);
      console.log(respose.data.token)
      localStorage.setItem("Token",respose.data.token);
      Navigate("/DashBoard");
  } 
  catch (error)
  {
     console.log(error);
  }
};


  return (
  <div className="auth-container">
    <div className="container-fluid  bg-overlay">
      <div className="d-flex justify-content-center align-items-center">
        <div className="col-md-5 bg-warning p-5 rounded">
         <div className="logo-container text-center">
          <img src= {logo} alt="" />
         </div>
         <div className="title">
          <h4>Login</h4>
          <p className="text-muted">Welcome Back please Enter your details</p>
         </div>
  <form onSubmit={handleSubmit(onSubmit)}>
  <div className="input-group mb-3">
    <span className="input-group-text">@</span>
    <input
      {...register("email", {
        required: "Email is required",
        pattern: {
          value: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/,
          message: "Email is not valid"
        }
      })}
      type="text"
      className="form-control"
      placeholder="Enter your Email"
      aria-label="Username"
    />
  </div>
  {errors.email && <span className='text-danger'>{errors.email.message}</span>}

  <div className="input-group mb-3">
    <span className="input-group-text">@</span>
    <input
      {...register("password", {
        required: "Password is required"
      })}
      type="password"
      className="form-control"
      placeholder="Enter your password"
      aria-label="password"
    />
  </div>
  {errors.password && <span className='text-danger'>{errors.password.message}</span>}



        <div className="links d-flex justify-content-between my-2">
        <Link className ="text-decoration-none text-black"  to="/register">Register Now?</Link>
         <Link className ="text-decoration-none text-success" to="/forget-Pass">Forget password</Link>
        </div>
        <button className="btn btn-success col-12 mx-auto" type="submit">Login</button>
        </form>

        </div> 
      </div>
    </div>
  </div>
  )
}
