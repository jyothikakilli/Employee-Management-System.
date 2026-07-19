export default function Notifications() {
  const notices = [
    "John Smith submitted leave request.",
    "Emily Brown joined Marketing.",
    "Payroll generated successfully.",
    "Meeting scheduled at 3 PM.",
  ];

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,.08)",
        marginTop: "25px",
      }}
    >
      <h2 style={{ color: "#1e3a8a" }}>
        Notifications
      </h2>

      {notices.map((item, index) => (
        <div
          key={index}
          style={{
            padding: "12px",
            borderBottom: "1px solid #eee",
          }}
        >
          🔔 {item}
        </div>
      ))}
    </div>
  );
}