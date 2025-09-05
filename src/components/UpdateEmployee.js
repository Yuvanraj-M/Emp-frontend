
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "../UpdateEmployee.css"; 

function UpdateEmployee() {
  const {id}=useParams();
  const [employee,setEmployee]=useState({firstName:"",lastName:"",email:""});
  const navigate=useNavigate();

   useEffect(()=>{
    loadEmployee();
   },[]);


   const loadEmployee=async()=>{
    const result= await axios.get(`http://localhost:9093/api/employees/${id}`);
    setEmployee(result.data);
   };

   const handleChange=(event)=>{
    setEmployee({...employee,[event.target.name]:event.target.value});
   };

   const updateEmployee= async(e)=>{
      e.preventDefault();
     await axios.put(`http://localhost:9093/api/employees/${id}`,employee);
     navigate("/");
   };

   return(
    <div className="container mt-4">
      <h2>Update Employee</h2>
      <form onSubmit={updateEmployee}>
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
        <button type="submit" className="btn btn-success">update</button>
        <button type="button" className="btn btn-secondary ms-2" onClick={()=>navigate("/")}>Cancel</button>
      </form>
    </div>
   );

}

export default UpdateEmployee;
