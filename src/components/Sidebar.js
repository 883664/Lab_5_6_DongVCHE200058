// src/components/Sidebar.js
import React from "react";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import Form from "react-bootstrap/Form";

/**
 * Sidebar hiển thị danh sách phòng ban dưới dạng checkbox.
 * props:
 *  - departments: mảng { id, depName }
 *  - selectedDeptIds: mảng các id (string) đang được chọn
 *  - onToggleDepartment: (depId) => void
 */
export default function Sidebar({ departments, selectedDeptIds, onToggleDepartment }) {
  return (
    <Card>
      <Card.Header className="fw-semibold">Departments</Card.Header>
      <ListGroup variant="flush">
        {departments.map((dep) => (
          <ListGroup.Item key={dep.id}>
            <Form.Check
              type="checkbox"
              id={`dep-${dep.id}`}
              label={dep.depName}
              checked={selectedDeptIds.includes(String(dep.id))}
              onChange={() => onToggleDepartment(String(dep.id))}
            />
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Card>
  );
}
