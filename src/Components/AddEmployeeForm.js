import { useState, useEffect } from "react";
import "./AddEmployeeForm.css";

function AddEmployeeForm({
  onAddingNewEmployee,
  setIsAddEmployeeFormOpen,
  editingEmployee,
  setEditingEmployee,
}) {
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    gender: "",
    dob: "",
    state: "",
    status: false,
  });

  useEffect(() => {
    if (editingEmployee) {
      setNewEmployee(editingEmployee);
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEmployee((prevData) => ({ ...prevData, [name]: value }));
  };

  function handleEmployeeFormSubmit(event) {
    event.preventDefault();
    const { name, gender, dob, state } = newEmployee;
    if (!name || !gender || !dob || !state) {
      alert("All fields required");
      return;
    }

    if (editingEmployee) {
      const updatedEmployee = { ...newEmployee, id: editingEmployee.id };

      try {
        fetch(`http://localhost:8080/api/employees/${editingEmployee.id}`, {
          method: "PUT",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify(updatedEmployee),
        }).then(() => setEditingEmployee(null));
      } catch (err) {
        console.error(err);
      }

      onAddingNewEmployee(updatedEmployee);
    } else {
      fetch("http://localhost:8080/api/employees", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(newEmployee),
      })
        .then((res) => res.json())
        .catch((err) => console.error(err));
      onAddingNewEmployee(newEmployee);
    }

    setNewEmployee({
      name: "",
      gender: "",
      dob: "",
      state: "",
      status: false,
    });

    setIsAddEmployeeFormOpen(false);
  }

  const handleClosebtnClk = () => {
    setEditingEmployee(null);
    setIsAddEmployeeFormOpen(false);
  };

  return (
    <>
      <div className="addemployee-form-container">
        <button onClick={() => handleClosebtnClk()}>&times;</button>
        <form onSubmit={handleEmployeeFormSubmit}>
          <label htmlFor="name" className="login-label">
            Full Name:
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="login-input"
            value={newEmployee.name}
            onChange={handleChange}
          />

          <label htmlFor="gender" className="login-label">
            Gender:
          </label>
          <input
            id="gender"
            type="text"
            name="gender"
            className="login-input"
            value={newEmployee.gender}
            onChange={handleChange}
          />

          <label htmlFor="dob" className="login-label">
            DOB:
          </label>
          <input
            id="dob"
            type="date"
            name="dob"
            className="login-input"
            value={newEmployee.dob}
            onChange={handleChange}
          />

          <label htmlFor="state" className="login-label">
            State
          </label>
          <select
            id="state"
            name="state"
            value={newEmployee.state}
            onChange={handleChange}
            className="login-select"
          >
            <option value="West Bengal">West Bengal</option>
            <option value="Maharashtra">Maharastra</option>
            <option value="Telengana">Telengana</option>
          </select>

          <label htmlFor="status" className="login-label">
            Status:
          </label>
          <input
            type="checkbox"
            name="status"
            checked={newEmployee.status}
            className="login-select"
            onChange={(e) =>
              setNewEmployee((prev) => ({
                ...prev,
                status: e.target.checked,
              }))
            }
          />

          <button type="submit" className="loginbtn">
            {editingEmployee ? "Edit" : "Add"} Employee
          </button>
        </form>
      </div>
      <div className="overlay"></div>
    </>
  );
}
export default AddEmployeeForm;
