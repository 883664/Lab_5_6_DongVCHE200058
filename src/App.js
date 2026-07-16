// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EmployeeListPage from "./pages/EmployeeListPage";
import CreateEmployeePage from "./pages/CreateEmployeePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Function 1: trang danh sách nhân viên (Home Page) */}
        <Route path="/" element={<EmployeeListPage />} />

        {/* Function 2: trang tạo nhân viên mới */}
        <Route path="/employee/create" element={<CreateEmployeePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
