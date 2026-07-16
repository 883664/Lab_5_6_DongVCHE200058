// src/pages/EmployeeListPage.js
import React, { useEffect, useMemo, useState, useCallback } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import EmployeeTable from "../components/EmployeeTable";
import { fetchAllData, deleteEmployee } from "../services/api";
import { buildEmployeeViewModels } from "../utils/joinData";

export default function EmployeeListPage() {
  const navigate = useNavigate();

  // Dữ liệu thô lấy từ Mock API
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State cho tìm kiếm và bộ lọc phòng ban
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDeptIds, setSelectedDeptIds] = useState([]);

  // ---- Load dữ liệu khi trang được mở ----
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchAllData();
      setEmployees(data.employees);
      setDepartments(data.departments);
      setProjects(data.projects);
      setWorkons(data.workons);
    } catch (err) {
      setError(err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ---- 1. Join dữ liệu quan hệ (employees + departments + projects + workons) ----
  const employeeViewModels = useMemo(
    () => buildEmployeeViewModels(employees, departments, projects, workons),
    [employees, departments, projects, workons]
  );

  // ---- 2. Lọc theo phòng ban đã chọn (checkbox sidebar) ----
  const filteredByDepartment = useMemo(() => {
    if (selectedDeptIds.length === 0) return employeeViewModels;
    return employeeViewModels.filter((emp) =>
      selectedDeptIds.includes(String(emp.depId))
    );
  }, [employeeViewModels, selectedDeptIds]);

  // ---- 3. Lọc theo từ khoá tìm kiếm (firstName hoặc lastName, không phân biệt hoa thường) ----
  const filteredBySearch = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();
    if (!keyword) return filteredByDepartment;
    return filteredByDepartment.filter(
      (emp) =>
        emp.firstName.toLowerCase().includes(keyword) ||
        emp.lastName.toLowerCase().includes(keyword)
    );
  }, [filteredByDepartment, searchTerm]);

  // ---- 4. Sắp xếp mặc định theo lương giảm dần ----
  const sortedEmployees = useMemo(() => {
    return [...filteredBySearch].sort((a, b) => b.salary - a.salary);
  }, [filteredBySearch]);

  // ---- Xử lý chọn / bỏ chọn phòng ban ----
  const handleToggleDepartment = (depId) => {
    setSelectedDeptIds((prev) =>
      prev.includes(depId) ? prev.filter((id) => id !== depId) : [...prev, depId]
    );
  };

  // Function 2 (Create) điều hướng sang route riêng
  const handleCreateClick = () => {
    navigate("/employee/create");
  };
  const handleDelete = async (emp) => {
    if (!window.confirm(`Xoá nhân viên "${emp.fullName}"?`)) return;
    try {
      await deleteEmployee(emp.id);
      await loadData();
    } catch (err) {
      alert(err.message || "Xoá thất bại");
    }
  };

  return (
    <Container className="py-4">
      <header className="text-center mb-4">
        <h1 className="h4 fw-bold text-uppercase">Employee Management System</h1>
      </header>

      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <Button variant="primary" onClick={handleCreateClick}>
          + Create Employee
        </Button>
      </div>

      <Row className="g-3">
        <Col xs={12} md={3}>
          <Sidebar
            departments={departments}
            selectedDeptIds={selectedDeptIds}
            onToggleDepartment={handleToggleDepartment}
          />
        </Col>

        <Col xs={12} md={9}>
          <Card>
            <Card.Body>
              {loading && (
                <div className="d-flex align-items-center gap-2">
                  <Spinner animation="border" size="sm" variant="primary" />
                  <span>Loading employees...</span>
                </div>
              )}
              {error && <p className="text-danger mb-0">{error}</p>}
              {!loading && !error && (
                <EmployeeTable
                  employees={sortedEmployees}
                  onDelete={handleDelete}
                />
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
