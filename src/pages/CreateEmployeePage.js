// src/pages/CreateEmployeePage.js
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";

import { getDepartments, createEmployee } from "../services/api";

const initialForm = {
  lastName: "",
  firstName: "",
  salary: "",
  gender: "Male",
  birthdate: "",
  depId: "",
};

export default function CreateEmployeePage() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getDepartments()
      .then(setDepartments)
      .catch(() => setSubmitError("Không thể tải danh sách phòng ban."));
  }, []);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  // ---- Validate: First/Last Name required (không được rỗng hoặc toàn khoảng trắng),
  // Salary bắt buộc và phải là số dương > 0, Department bắt buộc phải chọn ----
  const validate = (values) => {
    const newErrors = {};

    if (!values.lastName.trim()) {
      newErrors.lastName = "Last Name is required.";
    }

    if (!values.firstName.trim()) {
      newErrors.firstName = "First Name is required.";
    }

    if (!values.salary.toString().trim()) {
      newErrors.salary = "Salary is required.";
    } else {
      const salaryNumber = Number(values.salary);
      if (Number.isNaN(salaryNumber) || salaryNumber <= 0) {
        newErrors.salary = "Salary must be a positive number greater than 0.";
      }
    }

    if (!values.depId) {
      newErrors.depId = "Please select a department.";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return; // Chặn submit nếu có lỗi
    }

    const payload = {
      empName: {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
      },
      empSalary: Number(form.salary),
      empGender: form.gender,
      empBirthdate: form.birthdate || null,
      depId: Number(form.depId),
      supervisorId: null,
      dependents: [],
    };

    try {
      setSubmitting(true);
      await createEmployee(payload);
      navigate("/");
    } catch (err) {
      setSubmitError(err.message || "Tạo nhân viên thất bại. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setSubmitError(null);
  };

  return (
    <Container className="py-4" style={{ maxWidth: 640 }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h4 fw-bold mb-0">Create New Employee</h1>
        <Link to="/" className="btn btn-outline-secondary btn-sm">
          ← Back to list
        </Link>
      </div>

      <Card>
        <Card.Body>
          {submitError && <Alert variant="danger">{submitError}</Alert>}

          <Form noValidate onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Form.Group as={Col} md={6}>
                <Form.Label>Last Name *</Form.Label>
                <Form.Control
                  type="text"
                  value={form.lastName}
                  onChange={handleChange("lastName")}
                  isInvalid={!!errors.lastName}
                />
                {errors.lastName && (
                  <div className="text-danger small mt-1">{errors.lastName}</div>
                )}
              </Form.Group>

              <Form.Group as={Col} md={6}>
                <Form.Label>First Name *</Form.Label>
                <Form.Control
                  type="text"
                  value={form.firstName}
                  onChange={handleChange("firstName")}
                  isInvalid={!!errors.firstName}
                />
                {errors.firstName && (
                  <div className="text-danger small mt-1">{errors.firstName}</div>
                )}
              </Form.Group>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Salary (VND) *</Form.Label>
              <Form.Control
                type="number"
                min="0"
                step="any"
                value={form.salary}
                onChange={handleChange("salary")}
                isInvalid={!!errors.salary}
              />
              {errors.salary && (
                <div className="text-danger small mt-1">{errors.salary}</div>
              )}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="d-block">Gender</Form.Label>
              <Form.Check
                inline
                type="radio"
                label="Male"
                name="gender"
                id="gender-male"
                value="Male"
                checked={form.gender === "Male"}
                onChange={handleChange("gender")}
              />
              <Form.Check
                inline
                type="radio"
                label="Female"
                name="gender"
                id="gender-female"
                value="Female"
                checked={form.gender === "Female"}
                onChange={handleChange("gender")}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Birthdate</Form.Label>
              <Form.Control
                type="date"
                value={form.birthdate}
                onChange={handleChange("birthdate")}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Department *</Form.Label>
              <Form.Select
                value={form.depId}
                onChange={handleChange("depId")}
                isInvalid={!!errors.depId}
              >
                <option value="">-- Select Department --</option>
                {departments.map((dep) => (
                  <option key={dep.id} value={dep.id}>
                    {dep.depName}
                  </option>
                ))}
              </Form.Select>
              {errors.depId && (
                <div className="text-danger small mt-1">{errors.depId}</div>
              )}
            </Form.Group>

            <div className="d-flex gap-2">
              <Button variant="secondary" type="button" onClick={handleReset}>
                Reset
              </Button>
              <Button variant="primary" type="submit" disabled={submitting}>
                {submitting ? "Creating..." : "Create"}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
