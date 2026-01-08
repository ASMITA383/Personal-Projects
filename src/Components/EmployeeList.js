import "./EmployeeList.css";
function EmployeeList({
  employees,
  onDeleteEmployee,
  setIsAddEmployeeFormOpen,
  onEditEmployee,
  setEditingEmployee,
}) {
  const handleEditEmployee = () => {};
  const handleAddEmployeeBtnClk = () => {
    setEditingEmployee(null);
    setIsAddEmployeeFormOpen(true);
  };
  return (
    <>
      <div className="employee-list-header">
        <div>
          <button
            className="add-employee-btn"
            onClick={() => handleAddEmployeeBtnClk()}
          >
            +Add Employee
          </button>
        </div>
      </div>
      <div className="employee-list-body">
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Full Name</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>State</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>
                  <img src="/profile.png" alt="employee" className="emp-img" />
                </td>
                <td>{employee.name}</td>
                <td>{employee.gender}</td>
                <td>{employee.dob}</td>
                <td>{employee.state}</td>
                <td>
                  <label className="status-toggle">
                    <input
                      type="checkbox"
                      value={employee.status}
                      defaultChecked
                    />
                    <span className="slider"></span>
                  </label>
                </td>
                <td>
                  <div className="action-btns">
                    <button
                      className="btn edit"
                      onClick={() => onEditEmployee(employee)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn delete"
                      onClick={() => onDeleteEmployee(employee.id)}
                    >
                      Delete
                    </button>
                    <button className="btn print">Print</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export default EmployeeList;
