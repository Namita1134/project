import React, { useEffect, useState } from 'react'
import { Button, Modal, Table } from 'react-bootstrap'
import { deleteEmployeeAPI, getEmployeeAPI, EditEmployeeAPI } from '../../Services/AllAPI'
import { toast } from 'react-toastify'

function View() {
  const [show, setShow] = useState(false)
  const handleClose = () => setShow(false)

  const [editEmployee, setEditEmployee] = useState({ _id: "", name: "", email: "", salary: "" })
  const [allEmployees, setAllEmployees] = useState([])

  useEffect(() => {
    displayEmployee()
  }, [])

  const displayEmployee = async () => {
    try {
      const result = await getEmployeeAPI()
      if (result.status === 200) setAllEmployees(result.data)
    } catch (err) {
      console.log(err)
    }
  }

  const deleteEmployee = async (id) => {
    try {
      const result = await deleteEmployeeAPI(id)
      if (result.status === 200) {
        toast.success("Employee deleted successfully")
        displayEmployee()
      }
    } catch (err) {
      console.log(err)
    }
  }

  const handleShow = (emp) => {
    setEditEmployee(emp)
    setShow(true)
  }

  const handleUpdate = async () => {
    const { _id, name, email, salary } = editEmployee
    if (name && email && salary) {
      try {
        const result = await EditEmployeeAPI(_id, { name, email, salary })
        if (result.status === 200) {
          toast.success("Employee updated successfully")
          displayEmployee()
          handleClose()
        }
      } catch (err) {
        console.log(err)
      }
    } else {
      toast.warning("Please fill all fields")
    }
  }

  return (
    <>
      <Table striped bordered hover className='container mt-4'>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Salary</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        {allEmployees.length > 0 ? (
          <tbody>
            {allEmployees.map((emp, index) => (
              <tr key={emp._id}>
                <td>{index + 1}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.salary}</td>
                <td>
                  <button className='btn text-info' onClick={() => handleShow(emp)}>
                    <i className="fa-solid fa-pen-to-square"></i>
                  </button>
                </td>
                <td>
                  <button onClick={() => deleteEmployee(emp._id)} className='btn text-danger'>
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        ) : (
          <tbody>
            <tr>
              <td colSpan="6" className='text-center text-muted'>
                No employee details added yet
              </td>
            </tr>
          </tbody>
        )}
      </Table>

      {/* Edit Modal */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Update Employee Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input
            value={editEmployee.name}
            onChange={(e) => setEditEmployee({ ...editEmployee, name: e.target.value })}
            type="text"
            placeholder='Enter Name'
            className='form-control mt-2'
          />
          <input
            value={editEmployee.email}
            onChange={(e) => setEditEmployee({ ...editEmployee, email: e.target.value })}
            type="text"
            placeholder='Enter Email'
            className='form-control mt-2'
          />
          <input
            value={editEmployee.salary}
            onChange={(e) => setEditEmployee({ ...editEmployee, salary: e.target.value })}
            type="number"
            placeholder='Enter Salary'
            className='form-control mt-2'
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
          <Button variant="primary" onClick={handleUpdate}>Update</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default View
