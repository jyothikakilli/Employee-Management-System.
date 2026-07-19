import { useNavigate, useParams } from "react-router-dom";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h1>Edit Employee</h1>

      <h3>Employee ID : {id}</h3>

      <button
        onClick={() => {
          alert("Employee Deleted Successfully");
          navigate("/employees");
        }}
      >
        Delete Employee
      </button>
    </div>
  );
}