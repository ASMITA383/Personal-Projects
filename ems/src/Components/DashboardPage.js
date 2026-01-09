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
  const [searchText, setSearchText] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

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

  async function fetchUpdatedEmployeesData() {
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
    }, 200);
  }

  useEffect(() => {
    fetchData();
    setUsername(localStorage.getItem("username"));
  }, [isNewDataUpdated]);

  const filteredEmployees = employeeList.filter((emp) => {
    const matchesName = emp.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesGender = genderFilter ? emp.gender === genderFilter : true;

    const matchesStatus =
      statusFilter === "" ? true : emp.status === (statusFilter === "active");

    return matchesName && matchesGender && matchesStatus;
  });

  return (
    <div>
      <div className="dashboard-header-container">
        <h4 className="login-header">Welcome,{username}</h4>
        <button onClick={handleLogout} className="loginbtn">
          Logout
        </button>
      </div>
      <div className="filter-container">
        <input
          type="text"
          placeholder="Search by name"
          className="add-form-input"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <select
          className="add-form-select"
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value)}
        >
          <option value="">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <select
          className="add-form-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <div className="summary-card">
        <h4>Total Employees</h4>
        <p>{employeeList.length}</p>
      </div>

      {!employeeList ? (
        <Loading />
      ) : (
        <EmployeeList
          employees={filteredEmployees}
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
          onAddingNewEmployee={fetchUpdatedEmployeesData}
          // onUpdatingNewEmployee={fetchUpdatedEmployeesData}
        />
      ) : null}
    </div>
  );
}
export default DashboardPage;
