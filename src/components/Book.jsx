function Book({ title, price, image, url, isSelected, onSelect, isOnLoan }) {
  return (
    <div className={`book ${isSelected ? "selected" : ""}`} onClick={onSelect}>
      {isOnLoan && <div className="book-loan-badge">ON LOAN</div>}
      <img src={image} alt={title} className={isOnLoan ? "with-badge" : ""} />
      <h3>{title}</h3>
      <p>{price}</p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
      >
        <span>Learn more</span>
      </a>
    </div>
  );
}

export default Book;
