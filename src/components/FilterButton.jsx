import { useState } from "react";

function FilterButton({ books, onFilterChange, currentFilter }) {
  const [isOpen, setIsOpen] = useState(false);

  const publishers = [
    ...new Set(books.map((book) => book.publisher).filter(Boolean)),
  ];
  const languages = [
    ...new Set(books.map((book) => book.language).filter(Boolean)),
  ];

  const handleFilterSelect = (type, value) => {
    onFilterChange(type, value);
    setIsOpen(false);
  };

  return (
    <div className="filter-container">
      <div className="action-button" onClick={() => setIsOpen(!isOpen)}>
        <p>Filter {currentFilter.type !== "all" && "✓"}</p>
      </div>
      {isOpen && (
        <div className="filter-dropdown">
          <div
            className={`filter-option ${
              currentFilter.type === "all" ? "active" : ""
            }`}
            onClick={() => handleFilterSelect("all", null)}
          >
            All
          </div>
          {publishers.length > 0 && (
            <>
              <div className="filter-category">Publisher</div>
              {publishers.map((pub) => (
                <div
                  key={pub}
                  className={`filter-option ${
                    currentFilter.type === "publisher" &&
                    currentFilter.value === pub
                      ? "active"
                      : ""
                  }`}
                  onClick={() => handleFilterSelect("publisher", pub)}
                >
                  {pub}
                </div>
              ))}
            </>
          )}
          {languages.length > 0 && (
            <>
              <div className="filter-category">Language</div>
              {languages.map((lang) => (
                <div
                  key={lang}
                  className={`filter-option ${
                    currentFilter.type === "language" &&
                    currentFilter.value === lang
                      ? "active"
                      : ""
                  }`}
                  onClick={() => handleFilterSelect("language", lang)}
                >
                  {lang}
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default FilterButton;
