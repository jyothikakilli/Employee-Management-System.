import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaBuilding,
  FaPhone,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaSave,
} from "react-icons/fa";


export default function AddEmployee() {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    salary: "",
    joiningDate: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Employee Added Successfully!");
    console.log(employee);
  };

  return (
    <div>
      <h1
        style={{
          color: "#1e3a8a",
          marginBottom: "25px",
        }}
      >
        Add Employee
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          padding: "35px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,.08)",
          maxWidth: "850px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
          }}
        >
          <div>
            <label><FaUser /> Full Name</label>
            <input
              type="text"
              name="name"
              value={employee.name}
              onChange={handleChange}
              placeholder="Enter employee name"
              style={inputStyle}
            />
          </div>

          <div>
            <label><FaEnvelope /> Email</label>
            <input
              type="email"
              name="email"
              value={employee.email}
              onChange={handleChange}
              placeholder="Enter email"
              style={inputStyle}
            />
          </div>

          <div>
            <label><FaPhone /> Phone</label>
            <input
              type="text"
              name="phone"
              value={employee.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              style={inputStyle}
            />
          </div>

          <div>
            <label><FaBuilding /> Department</label>
            <select
              name="department"
              value={employee.department}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="">Select Department</option>
              <option>IT</option>
              <option>HR</option>
              <option>Finance</option>
              <option>Marketing</option>
              <option>Sales</option>
            </select>
          </div>

          <div>
            <label><FaMoneyBillWave /> Salary</label>
            <input
              type="number"
              name="salary"
              value={employee.salary}
              onChange={handleChange}
              placeholder="Enter salary"
              style={inputStyle}
            />
          </div>

          <div>
            <label><FaCalendarAlt /> Joining Date</label>
            <input
              type="date"
              name="joiningDate"
              value={employee.joiningDate}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>
        </div>

        <button
          type="submit"
          style={{
            marginTop: "30px",
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "14px 28px",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <FaSave />
          Save Employee
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "15px",
  outline: "none",
} as React.CSSProperties;