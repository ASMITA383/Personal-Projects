import "./DeleteEmployeeAlert.css";
function DeleteEmployeeAlert({
  onDeleteEmployee,
  setIsDeleteAlertOpen,
  deletingEmployee,
}) {
  const handleEmployeeDelete = (wantToDelete) => {
    wantToDelete
      ? onDeleteEmployee(deletingEmployee.id)
      : setIsDeleteAlertOpen(false);

    setIsDeleteAlertOpen(false);
  };

  return (
    <>
      <div className="deleteemployee-alert-container">
        <div classname="clos-btn-container">
          <button
            onClick={() => setIsDeleteAlertOpen(false)}
            className="alert-close-btn"
          >
            &times;
          </button>
        </div>
        <div>
          <h5>Do you want to delete {deletingEmployee.name} ?</h5>
        </div>

        <div className="delete-options">
          <button
            value={true}
            className="option yes"
            onClick={() => handleEmployeeDelete(true)}
          >
            Yes
          </button>
          <button
            value={false}
            className="option no"
            onClick={() => handleEmployeeDelete(false)}
          >
            No
          </button>
        </div>
      </div>
      <div className="overlay-alert"></div>
    </>
  );
}

export default DeleteEmployeeAlert;
