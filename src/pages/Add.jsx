import React, { useState } from 'react'
import { Button, Col, Modal, Row, Toast, } from 'react-bootstrap';
import { addProjectAPI } from '../../Services/AllAPI';
import { toast } from 'react-toastify';








function Add() {
    const [show, setShow] = useState(false);
    const handleClose = () => { setShow(false); }
    const handleShow = () => setShow(true);


    
  //state for store data
  const[prodetails,setprodetails]=useState({projectname:"",projectmanager:"",tmembers:"",status:""})
  console.log(prodetails);

  //to store data

  const handleupload=async()=>{
    const {projectname,projectmanager,tmembers,status}=prodetails
    if(projectname && projectmanager && tmembers && status){
        try{
            const result= await addProjectAPI({projectname,projectmanager,tmembers,status})
            console.log(result);
            if(result.status==200){
                toast.success("project added successfully")
                handleClose()
           
            }
            else{
                if(result.status==406){
                    toast.warning(result.response.data)
                }
            }

            

        }
        catch(err){
            console.log(err);
            
        }
    }
    else{
        toast.warning("enter the field completely")
    }

  }
    return (
        <>
            <div>
                <button onClick={handleShow} className='btn btn-primary text-light'>Click Here To Add</button>
            </div>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}

            >
                <Modal.Header closeButton>
                    <Modal.Title className='text-primary'>project Details..!!</Modal.Title>
                </Modal.Header>
                <Row>


                    <Col lg={9} md={6} sm={12} >

                        <input onChange={(e)=>setprodetails({...prodetails,projectname:e.target.value})} type="text" placeholder='PROJECT NAME' className='form-control mb-3' />
                        <input  onChange={(e)=>setprodetails({...prodetails,projectmanager:e.target.value})} type="text" placeholder='PROJECT MANAGER' className='form-control mb-3' />
                        <input  onChange={(e)=>setprodetails({...prodetails,tmembers:e.target.value})} type="text" placeholder='TEAM MEMBERS' className='form-control mb-3' />
                        <input  onChange={(e)=>setprodetails({...prodetails,status:e.target.value})} type="text" placeholder='STATUS' className='form-control mb-3' />




                    </Col>
                    <Col lg={12} md={6} sm={12} >

                    </Col>


                </Row>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleupload} >upload</Button>
                </Modal.Footer>
            </Modal>


        </>
    )
}

export default Add