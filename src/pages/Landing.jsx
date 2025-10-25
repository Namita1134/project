import React from 'react'
import Add from './Add'
import View from './View'
import { Link } from 'react-router-dom'
import { Button } from 'react-bootstrap'







function Landing() {
  return (
    <>
    <div>
        <h2 className='text-center mt-5 text-primary'>Project Management System</h2>
    </div>
    <div className='row'>
        <div className='col-lg-6 ps-5 text-primary mt-5'>

            <h5>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magnam minima eveniet quo veniam ad est quaerat minus sint. Obcaecati eaque fugiat est quibusdam maxime totam aspernatur pariatur quam error quis.lorem
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magnam minima eveniet quo veniam ad est quaerat minus sint. Obcaecati eaque fugiat est quibusdam maxime totam aspernatur pariatur quam error quis.lorem

                
            </h5>
        <Add/>
                   <Link to={'/view'}><button className='btn btn-dark text-light'>Click Here To view</button> </Link>


        <View/>

        </div>

    </div>



    </>
  )
}

export default Landing