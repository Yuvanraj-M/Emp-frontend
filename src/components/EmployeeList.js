

import React, { use, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../EmployeeTable.css";

function EmployeeList() {
  const [employees,setEmployees]=useState([]);
  const navigate=useNavigate();

    useEffect(() =>{
      loadEmployees();
    },[]);


    const loadEmployees= async ()=>{
      const result=await axios.get("http://localhost:9093/api/employees");
      setEmployees(result.data);
    }

    const deleteEmployee= async (id)=>{
      await axios.delete(`http://localhost:9093/api/employees/${id}`);
      loadEmployees();
    }

    return(
      <div>
        <h1>Employee Summary</h1>
        <button onClick={()=>navigate("/add")}>Add Employeee</button>
        <table>
          <thead>
            <tr>
            <th>S.NO</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              employees.map((emp,index)=>(
                <tr key={emp.id}>
                  <td>{index+1}</td>
                  <td>{emp.firstName}</td>
                  <td>{emp.lastName}</td>
                  <td>{emp.email}</td>
                  <td>
                    <button onClick={()=>navigate(`/update/${emp.id}`)}>Update</button>
                    <button onClick={()=>deleteEmployee(emp.id)}>Delete</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    )


}

export default EmployeeList;
