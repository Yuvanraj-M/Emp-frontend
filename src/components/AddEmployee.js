
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function AddEmployee() {
  const [employee,setEmployee]=useState({firstName:"",lastName:"",email:""});
  const navigate=useNavigate();

  const handleChange=(event)=>{
    setEmployee({...employee,[event.target.name]:event.target.value})
  };

   const saveEmployee= async(e)=>{
    e.preventDefault();
    await axios.post("http://localhost:9093/api/employees",employee);
    navigate("/");
   };


  return(
    <div className="container mt-4">
      <h2>ADD Employee</h2>
      <form onSubmit={saveEmployee}>
        <div className="mb-3">
          <label>First Name</label>
          <input type="text" className="form-control" name="firstName" value={employee.firstName} onChange={handleChange} required />
        </div>
         <div className="mb-3">
          <label>Last Name</label>
          <input type="text" className="form-control" name="lastName" value={employee.lastName} onChange={handleChange} required />
        </div>
         <div className="mb-3">
          <label>Email</label>
          <input type="email" className="form-control" name="email" value={employee.email} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-success">Save</button>
        <button type="button" className="btn btn-secondary ms-2" onClick={()=>navigate("/")}>Cancel</button>
      </form>
    </div>

  );
}

export default AddEmployee;
