  import logo from './logo.svg';
  import './App.css';
  import EmployeeList from './components/EmployeeList';
  import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
  import AddEmployee from './components/AddEmployee';
  import UpdateEmployee from './components/UpdateEmployee.js';
  function App() {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<AddEmployee />} />
            <Route path="/update/:id" element={<UpdateEmployee />} />
        </Routes>
      </Router>
    );
      
    
  }

export default App;
