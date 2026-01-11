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
      console.log(newEmployee);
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
          <label htmlFor="name" className="add-form-label">
            Full Name:
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="add-form-input"
            value={newEmployee.name}
            onChange={handleChange}
          />

          <label htmlFor="gender" className="add-form-label">
            Gender:
          </label>
          <input
            id="gender"
            type="text"
            name="gender"
            className="add-form-input"
            value={newEmployee.gender}
            onChange={handleChange}
          />

          <label htmlFor="dob" className="add-form-label">
            DOB:
          </label>
          <input
            id="dob"
            type="date"
            name="dob"
            className="add-form-input"
            value={newEmployee.dob}
            onChange={handleChange}
          />

          <label htmlFor="state" className="add-form-label">
            State
          </label>
          <select
            id="state"
            name="state"
            value={newEmployee.state}
            onChange={handleChange}
            className="add-form-select"
          >
            <option value="null">select</option>
            <option value="West Bengal">West Bengal</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Delhi">Delhi</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Maharashtra">Maharastra</option>
            <option value="Telengana">Telengana</option>
          </select>

          <label htmlFor="status" className="add-form-label">
            Status:
          </label>
          <select
            id="status"
            name="status"
            className="login-select"
            value={newEmployee.status}
            onChange={(e) =>
              setNewEmployee((prev) => ({
                ...prev,
                status: e.target.value === "true",
              }))
            }
          >
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>

          <button type="submit" className="add-employee-btn">
            {editingEmployee ? "Edit" : "Add"} Employee
          </button>
        </form>
      </div>
      <div className="overlay"></div>
    </>
  );
}
export default AddEmployeeForm;
