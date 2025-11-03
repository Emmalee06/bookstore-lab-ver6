import { useState } from "react";
import "./LoanForm.css";

function LoanForm({ availableBooks, onSubmitLoan }) {
  const [borrowerName, setBorrowerName] = useState("");
  const [selectedBook, setSelectedBook] = useState("");
  const [loanPeriod, setLoanPeriod] = useState(1);

  const handleSubmit = () => {
    if (borrowerName && selectedBook) {
      onSubmitLoan({
        borrowerName,
        bookId: selectedBook,
        loanPeriod: parseInt(loanPeriod),
      });
      setBorrowerName("");
      setSelectedBook("");
      setLoanPeriod(1);
    }
  };

  if (availableBooks.length === 0) {
    return (
      <div className="no-books-message">
        <p>There are no available books to borrow</p>
      </div>
    );
  }

  return (
    <div className="loan-form-container">
      <h3>Loan a Book</h3>
      <div className="loan-form-fields">
        <div className="loan-form-field">
          <label>
            Borrower Name <span className="required">*</span>
          </label>
          <input
            type="text"
            value={borrowerName}
            onChange={(e) => setBorrowerName(e.target.value)}
            required
          />
        </div>

        <div className="loan-form-field">
          <label>
            Select Book <span className="required">*</span>
          </label>
          <select
            value={selectedBook}
            onChange={(e) => setSelectedBook(e.target.value)}
            required
          >
            <option value="">Choose a book...</option>
            {availableBooks.map((book) => (
              <option key={book.id} value={book.id}>
                {book.title}
              </option>
            ))}
          </select>
        </div>

        <div className="loan-form-field">
          <label>
            Loan Period (weeks) <span className="required">*</span>
          </label>
          <input
            type="number"
            value={loanPeriod}
            onChange={(e) => setLoanPeriod(e.target.value)}
            min="1"
            max="4"
            required
          />
        </div>

        <button onClick={handleSubmit} className="loan-form-submit">
          Create Loan
        </button>
      </div>
    </div>
  );
}

export default LoanForm;
