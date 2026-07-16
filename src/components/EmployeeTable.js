// src/components/EmployeeTable.js
import React from "react";
import Table from "react-bootstrap/Table";
import Badge from "react-bootstrap/Badge";
import Button from "react-bootstrap/Button";

function formatSalary(salary) {
  return salary.toLocaleString("vi-VN") + " VND";
}

/**
 * Bảng hiển thị danh sách nhân viên.
 * props:
 *  - employees: mảng employee view-model (đã join)
 *  - onDelete: callback khi bấm nút Delete (Function 1)
 */
export default function EmployeeTable({ employees, onDelete }) {
  if (employees.length === 0) {
    return <p className="text-center text-muted py-4">No employees found.</p>;
  }

  return (
    <Table striped hover responsive className="align-middle">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Full Name</th>
          <th>Salary</th>
          <th>Gender</th>
          <th>Department</th>
          <th>Dependents</th>
          <th>Participating Projects (Total Hours)</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id}>
            <td>{emp.id}</td>
            <td>{emp.fullName}</td>
            <td>{formatSalary(emp.salary)}</td>
            <td>{emp.gender}</td>
            <td>
              <Badge bg="secondary">{emp.departmentName}</Badge>
            </td>
            <td>{emp.dependentsCount}</td>
            <td>{emp.projectsSummary}</td>
            <td>
              <Button
                size="sm"
                variant="outline-danger"
                onClick={() => onDelete && onDelete(emp)}
              >
                Delete
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
