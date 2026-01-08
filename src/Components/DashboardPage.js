import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeList from "./EmployeeList";
import AddEmployeeForm from "./AddEmployeeForm";
import Loading from "./Loading";
import "./DashboardPage.css";
function DashboardPage({ setIsAuthenticated }) {
  const navigate = useNavigate();
  const [employeeList, setEmployeeList] = useState([]);
  const [username, setUsername] = useState();
  const [isAddEmployeeFormOpen, setIsAddEmployeeFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState();
  const [isNewDataUpdated, setIsNewDataUpdated] = useState(false);

  async function fetchData() {
    try {
      const res = await fetch("http://localhost:8080/api/employees");
      if (!res.ok) throw new Error("Loading");
      const data = await res.json();
      setEmployeeList(data);
    } catch (err) {
      console.error(err);
    }
  }

  function handleLogout(event) {
    event.preventDefault();

    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("username");
    setIsAuthenticated(false);
    navigate("/");
  }

  function handleDeleteEmployee(id) {
    fetch(`http://localhost:8080/api/employees/${id}`, {
      method: "DELETE",
    })
      .then(
        setEmployeeList((employees) =>
          employees.filter((employee) => employee.id !== id)
        )
      )
      .then(console.log("deleted successfully"))
      .catch((err) => console.error(err));
  }

  const handleEditEmployee = (editingEmployee) => {
    setIsAddEmployeeFormOpen(true);
    setEditingEmployee(editingEmployee);
  };

  async function fetchUpdatedEmployeeData() {
    setTimeout(async function () {
      try {
        const res = await fetch("http://localhost:8080/api/employees");
        if (!res.ok) throw new Error("Loading");
        const data = await res.json();
        setEmployeeList(data);
        setIsNewDataUpdated((prevState) => !prevState);
      } catch (err) {
        console.error(err);
      }
    }, 100);
  }

  useEffect(() => {
    fetchData();
    setUsername(localStorage.getItem("username"));
  }, [isNewDataUpdated]);

  return (
    <div>
      <div className="dashboard-header-container">
        <h4 className="login-header">Welcome,{username}</h4>
        <button onClick={handleLogout} className="loginbtn">
          Logout
        </button>
      </div>

      {!employeeList ? (
        <Loading />
      ) : (
        <EmployeeList
          employees={employeeList}
          onDeleteEmployee={handleDeleteEmployee}
          onEditEmployee={handleEditEmployee}
          setEditingEmployee={setEditingEmployee}
          setIsAddEmployeeFormOpen={setIsAddEmployeeFormOpen}
        />
      )}
      {isAddEmployeeFormOpen ? (
        <AddEmployeeForm
          setIsAddEmployeeFormOpen={setIsAddEmployeeFormOpen}
          editingEmployee={editingEmployee}
          setEditingEmployee={setEditingEmployee}
          onAddingNewEmployee={fetchUpdatedEmployeeData}
        />
      ) : null}
    </div>
  );
}
export default DashboardPage;
