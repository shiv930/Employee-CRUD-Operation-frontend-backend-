import React, { useEffect, useState } from "react";
import {
  createEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
} from "./api/empoyeeApi";
import EmployeeList from "./pages/EmployeeList";

const App = () => {
  const [employee, setemployee] = useState([]);
  const [data, setdata] = useState({});
  const [edit, setedit] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setdata((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if(edit){
        await updateEmployee(edit, data)
      }else{
        await  createEmployee(data)
      }
      await fetchData();
      setdata({})
      setedit(null)
    } catch (error) {
      console.log(error);
    }
  };
  let fetchData = async () => {
    try {
      let res = await getEmployees();
      console.log("data fetched successfully", res);
      setemployee(res.data);
    } catch (error) {
      console.log("error from fetchData ok ", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    try {
      let res = await deleteEmployee(id);
      setemployee((prev) => prev.filter((elem) => elem._id !== id));
      console.log("employee deleted");
    } catch (error) {
      console.log("error from handle delete ", error);
    }
  };

  const handleEdit =  (employee) => {
    setdata(employee);
    setedit(employee._id);
    
  };
  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="grid lg:grid-cols-[350px_1fr] gap-6">
        {/* LEFT SIDE FORM */}
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 h-fit sticky top-5">
          <h1 className="text-2xl font-bold text-white text-center mb-5">
            Employee Registration
          </h1>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              name="employeeName"
              value={data?.employeeName || ""}
              onChange={handleChange}
              placeholder="Employee Name"
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700"
            />

            <input
              type="email"
              name="email"
              value={data?.email || ""}
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700"
            />

            <input
              type="text"
              name="mobile"
              value={data?.mobile || ""}
              onChange={handleChange}
              placeholder="Mobile Number"
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700"
            />

            <select
              name="designation"
              value={data?.designation || ""}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700"
            >
              <option value="">Select Designation</option>
              <option value="DEVELOPER">Developer</option>
              <option value="MANAGER">Manager</option>
            </select>

            <input
              type="text"
              name="employeeId"
              value={data?.employeeId || ""}
              onChange={handleChange}
              placeholder="Employee ID"
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700"
            />

            <input
              type="text"
              name="company"
              value={data?.company || ""}
              onChange={handleChange}
              placeholder="Company Name"
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700"
            />

            <textarea
              name="address"
              rows="3"
              value={data?.address || ""}
              onChange={handleChange}
              placeholder="Address"
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
            >
              {edit ? "Update Employee" : "Save Employee"}
            </button>
          </form>
        </div>

        {/* RIGHT SIDE CARDS */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-6">
            Employee Directory
          </h1>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {employee.map((emp, index) => (
              <EmployeeList
                key={index}
                employees={emp}
                handleDelete={handleDelete}
                handleEdit={handleEdit}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
