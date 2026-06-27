import React from 'react'
import { Routes, Route } from "react-router";

import EmployeeList from '../pages/EmployeeList';

import App from '../App';
const MainRoutes = () => {
  return (
    <Routes>
        <Route path= "/" element={<App/>} />
        {/* <Route path='/employeesList' element={<EmployeeList/>}/> */}
        
    </Routes>
  )
}

export default MainRoutes
