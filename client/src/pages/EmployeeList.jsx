import React from "react";

const EmployeeList = ({ employees,handleDelete,handleEdit }) => {
  return (
    <div className="bg-slate-900 border border-blue-500/30 rounded-2xl p-5 shadow-lg hover:scale-105 transition duration-300">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white">
          {employees.employeeName}
        </h2>

        <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
          {employees.designation}
        </span>
      </div>

      <div className="space-y-2 text-slate-300">
        <p>📧 {employees.email}</p>
        <p>📱 {employees.mobile}</p>
        <p>🏢 {employees.company}</p>
        <p>🆔 {employees.employeeId}</p>
        <p>📍 {employees.address}</p>
      </div>

      <div className="flex gap-3 mt-5">
        <button
        onClick={()=> handleEdit(employees)}
        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg">
          Edit
        </button>

        <button
        onClick={()=> handleDelete(employees._id)}
        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg">
          Delete
        </button>
      </div>
    </div>
  );
};

export default EmployeeList;