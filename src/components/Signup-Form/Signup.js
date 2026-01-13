import React from 'react'
import './Signup.css'
import logo from './logo.png'
import { useFormik } from 'formik';

import * as Yup from 'yup'

export const signupSchema = Yup.object({
    name: Yup.string().min(3).max(20).required('please enter your name'),
    email: Yup.string().email('please enter valid email').required('please enter your email'),
    password: Yup.string().required('please enter your password'),
    rpassword: Yup.string().oneOf([Yup.ref('password')], 'Password do not matche!').required('Please enter confirm password')
})


const initialValues = {
  name:'',
  email:'',
  password:'',
  rpassword: ''
}

const Signup = () => {

    const {values, handleBlur, handleChange, handleSubmit, errors, touched} = useFormik({
        initialValues,
        validationSchema: signupSchema,
        onSubmit: (values, actions) => {
        console.log(values);
        actions.resetForm();
     
       }
    })
  return (
    <div className='App'>
      <img className='slogo' src={logo} alt=''></img>
      
        <form className='signup-form' onSubmit={handleSubmit}>
          <p>Create Account</p>
        <label>Your name</label>
        <input type='text' name='name' value={values.name} onBlur={handleBlur} onChange={handleChange}></input>
        <div className='errors'>
            {errors.name && touched.name && <p className='form-error'>{errors.name}</p>}
        </div>

        <label>Enter mobile number or email</label>
        <input type='email' name='email' value={values.email} onBlur={handleBlur} onChange={handleChange}></input>
        <div className='errors'>
            {errors.email && touched.email && <p className='form-error'>{errors.email}</p>}
        </div>

        <label>Password (at least 6 characters)</label>
        <input type='password' name='password' value={values.password} onBlur={handleBlur} onChange={handleChange}></input>
        <div className='errors'>
            {errors.password && touched.password && <p className='form-error'>{errors.password}</p>}
        </div>

        <label>Re-enter password</label>
        <input type='password' name='rpassword' value={values.rpassword} onBlur={handleBlur} onChange={handleChange}></input>
        <div className='errors'>
            {errors.rpassword && touched.rpassword && <p className='form-error'>{errors.rpassword}</p>}
        </div>

        <button type='submit'>Submit</button>
      </form>

      {/* <footer>
        <div className='foot-panel3'>
            <div className='logo'>
                <img src={logo} alt='logo'></img>
            </div>
        </div>

        <div className='foot-panel4'>
            <div className='pages'>
                 <a>Conditions of Use </a>
                 <a>Privacy Notice </a>
                 <a>Your Ads Privacy Choices</a>
            </div>

            <div className='copyright'>
                © 1996-2025, Amazon.com, Inc. or its affiliates
            </div>

        </div>
      </footer> */}
    </div>
  )
}

export default Signup