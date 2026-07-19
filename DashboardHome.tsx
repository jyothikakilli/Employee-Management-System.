import {
  FaUsers,
  FaUserCheck,
  FaBuilding,
  FaMoneyBillWave,
} from "react-icons/fa";

import EmployeeChart from "../components/EmployeeChart";
import DepartmentChart from "../components/DepartmentChart";
import Notifications from "../components/Notifications";

export default function DashboardHome() {
  const cards = [
    {
      title: "Total Employees",
      value: "245",
      color: "#2563eb",
      icon: <FaUsers size={30} />,
    },
    {
      title: "Present Today",
      value: "220",
      color: "#16a34a",
      icon: <FaUserCheck size={30} />,
    },
    {
      title: "Departments",
      value: "12",
      color: "#9333ea",
      icon: <FaBuilding size={30} />,
    },
    {
      title: "Monthly Payroll",
      value: "$185K",
      color: "#f59e0b",
      icon: <FaMoneyBillWave size={30} />,
    },
  ];

  return (
    <div>
      <h1
        style={{
          color: "#1e3a8a",
          marginBottom: "25px",
        }}
      >
        Dashboard
      </h1>

      {/* Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: "20px",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,.08)",
            }}
          >
            <div>
              <h3 style={{ color: "#64748b" }}>{card.title}</h3>

              <h1>{card.value}</h1>
            </div>

            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: card.color,
                color: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <EmployeeChart />
        <DepartmentChart />
      </div>

      {/* Recent Employees */}
      <div
        style={{
          background: "white",
          marginTop: "30px",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,.08)",
        }}
      >
        <h2 style={{ color: "#1e3a8a" }}>Recent Employees</h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#2563eb",
                color: "white",
              }}
            >
              <th style={{ padding: "12px" }}>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style={{ padding: "12px" }}>101</td>
              <td>John Smith</td>
              <td>IT</td>
              <td style={{ color: "green" }}>Active</td>
            </tr>

            <tr>
              <td style={{ padding: "12px" }}>102</td>
              <td>Sara Wilson</td>
              <td>HR</td>
              <td style={{ color: "orange" }}>Leave</td>
            </tr>

            <tr>
              <td style={{ padding: "12px" }}>103</td>
              <td>David Lee</td>
              <td>Finance</td>
              <td style={{ color: "green" }}>Active</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Notifications */}
      <Notifications />
    </div>
  );
}