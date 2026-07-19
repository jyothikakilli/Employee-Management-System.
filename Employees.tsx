import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaEdit,
  FaTrash,
  FaSearch,
  FaUserPlus,
} from "react-icons/fa";

export default function Employees() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [employees, setEmployees] = useState([
    {
      id: 101,
      name: "John Smith",
      email: "john@gmail.com",
      department: "IT",
      status: "Active",
    },
    {
      id: 102,
      name: "Sara Wilson",
      email: "sara@gmail.com",
      department: "HR",
      status: "Leave",
    },
    {
      id: 103,
      name: "David Lee",
      email: "david@gmail.com",
      department: "Finance",
      status: "Active",
    },
    {
      id: 104,
      name: "Emily Brown",
      email: "emily@gmail.com",
      department: "Marketing",
      status: "Active",
    },
  ]);

  // Search
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.email.toLowerCase().includes(search.toLowerCase()) ||
    emp.department.toLowerCase().includes(search.toLowerCase()) ||
    emp.id.toString().includes(search)
  );

  // Delete
  const handleDelete = (id: number) => {
    if (window.confirm("Delete this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  return (
    <div>

      {/* Header */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h1
          style={{
            color: "#1e3a8a",
            margin: 0,
          }}
        >
          Employee List
        </h1>

        <button
          onClick={() => navigate("/dashboard/add")}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "15px",
          }}
        >
          <FaUserPlus />
          Add Employee
        </button>
      </div>

      {/* Search */}

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "25px",
          boxShadow: "0 5px 15px rgba(0,0,0,.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <FaSearch color="#2563eb" size={20} />

          <input
            type="text"
            placeholder="Search by Name, Email, Department or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "15px",
            }}
          />
        </div>
      </div>

      {/* Table */}

      <div
        style={{
          background: "white",
          borderRadius: "15px",
          overflow: "hidden",
          boxShadow: "0 8px 20px rgba(0,0,0,.08)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#2563eb",
                color: "white",
              }}
            >
              <th style={{ padding: "15px" }}>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp) => (
                <tr
                  key={emp.id}
                  style={{
                    textAlign: "center",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <td style={{ padding: "18px" }}>{emp.id}</td>

                  <td>{emp.name}</td>

                  <td>{emp.email}</td>

                  <td>{emp.department}</td>

                  <td>
                    <span
                      style={{
                        background:
                          emp.status === "Active"
                            ? "#22c55e"
                            : "#f59e0b",
                        color: "white",
                        padding: "6px 15px",
                        borderRadius: "20px",
                        fontSize: "14px",
                      }}
                    >
                      {emp.status}
                    </span>
                  </td>

                  <td>

                    <button
                      onClick={() =>
                        navigate(`/dashboard/edit/${emp.id}`)
                      }
                      style={{
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        padding: "8px 12px",
                        borderRadius: "6px",
                        marginRight: "10px",
                        cursor: "pointer",
                      }}
                    >
                      <FaEdit />
                    </button>

                    <button
                      onClick={() => handleDelete(emp.id)}
                      style={{
                        background: "#ef4444",
                        color: "white",
                        border: "none",
                        padding: "8px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      <FaTrash />
                    </button>

                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    padding: "30px",
                    textAlign: "center",
                    color: "gray",
                    fontSize: "18px",
                  }}
                >
                  No Employee Found
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>

    </div>
  );
}