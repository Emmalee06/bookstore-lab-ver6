function AddButton({ onClick }) {
  return (
    <div className="add-button" onClick={onClick}>
      <h2>+</h2>
      <p>New</p>
    </div>
  );
}

export default AddButton;
