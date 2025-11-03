function QuitButton({ onClick }) {
  return (
    <div className="action-button" onClick={onClick}>
      <p>Quit</p>
    </div>
  );
}

export default QuitButton;
