function ManageLoansButton({ onClick, isActive }) {
  return (
    <div
      className={`action-button ${isActive ? "active" : ""}`}
      onClick={onClick}
    >
      <p>Manage Loans</p>
    </div>
  );
}

export default ManageLoansButton;
