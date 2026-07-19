type Props = {
  title: string;
  value: string;
  color: string;
};

export default function StatCard({ title, value, color }: Props) {
  return (
    <div
      style={{
        background: color,
        color: "white",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 10px 20px rgba(0,0,0,.15)",
        transition: "0.3s",
      }}
    >
      <h3 style={{ fontSize: "18px", marginBottom: "10px" }}>{title}</h3>

      <h1 style={{ fontSize: "38px", fontWeight: "bold" }}>{value}</h1>
    </div>
  );
}