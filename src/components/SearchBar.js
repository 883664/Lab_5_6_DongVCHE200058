// src/components/SearchBar.js
import React from "react";
import InputGroup from "react-bootstrap/InputGroup";
import Form from "react-bootstrap/Form";

/**
 * Thanh tìm kiếm theo First Name / Last Name (không phân biệt hoa thường).
 * props:
 *  - value: string
 *  - onChange: (value) => void
 */
export default function SearchBar({ value, onChange }) {
  return (
    <InputGroup style={{ maxWidth: 360 }}>
      <InputGroup.Text>🔍</InputGroup.Text>
      <Form.Control
        type="text"
        placeholder="Search by first name or last name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </InputGroup>
  );
}
