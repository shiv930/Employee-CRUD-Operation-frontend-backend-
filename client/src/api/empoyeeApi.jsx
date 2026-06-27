import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

// CREATE
export const createEmployee = async(data) => {
  const res = await api.post("/api/employees/create", data);
  return res.data;
};

// READ ALL
export const getEmployees = async () => {
  const res = await api.get("/api/employees");
  return res.data;
};

// SINGLE EMPLOYEE
export const getsingleEmployee = async (id) => {
  const res = await api.get(`/api/employees/${id}`);
  return res.data;
};

// UPDATE
export const updateEmployee = async (id, data) => {
  const res = await api.patch(
    `/api/employees/update/${id}`,
    data
  );
  return res.data;
};

// DELETE
export const deleteEmployee = async (id) => {
  const res = await api.delete(
    `/api/employees/delete/${id}`
  );
  return res.data;
};