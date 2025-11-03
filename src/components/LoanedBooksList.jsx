import "./LoanedBooksList.css";

function LoanedBooksList({ loans, books }) {
  if (loans.length === 0) {
    return (
      <div className="no-loans-message">
        <p>No books currently on loan</p>
      </div>
    );
  }

  return (
    <div className="loaned-books-container">
      <h3>Loaned Books</h3>
      <div className="loaned-books-list">
        {loans.map((loan) => {
          const book = books.find((b) => b.id === loan.bookId);
          if (!book) return null;

          return (
            <div key={loan.id} className="loaned-book-item">
              <div className="loaned-book-title">
                <strong>{book.title}</strong>
              </div>
              <div className="loaned-book-details">
                <div>
                  Borrower: <strong>{loan.borrowerName}</strong>
                </div>
                <div>
                  Due Date: <strong>{loan.dueDate}</strong>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LoanedBooksList;
