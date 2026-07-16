// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9999",
});

// Lấy toàn bộ dữ liệu cần thiết cho trang danh sách nhân viên
export async function fetchAllData() {
  const [employeesRes, departmentsRes, projectsRes, workonsRes] = await Promise.all([
    api.get("/employees"),
    api.get("/departments"),
    api.get("/projects"),
    api.get("/workons"),
  ]);

  return {
    employees: employeesRes.data,
    departments: departmentsRes.data,
    projects: projectsRes.data,
    workons: workonsRes.data,
  };
}

export async function getDepartments() {
  const res = await api.get("/departments");
  return res.data;
}

export async function deleteEmployee(id) {
  await api.delete(`/employees/${id}`);
  return true;
}

export async function createEmployee(employee) {
  const res = await api.post("/employees", employee);
  return res.data;
}

export async function getEmployeeById(id) {
  const res = await api.get(`/employees/${id}`);
  return res.data;
}

export default api;
