import { useState } from "react";
import { Form } from "react-bootstrap";
import "./SearchBar.css";

function SearchBar({ searchTerm, setSearchTerm }) {
  const [searchOpen, setSearchOpen] = useState(false);

  const handleToggleClick = () => {
    setSearchOpen((prev) => !prev);
  };

  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <Form className={`app-search ${searchOpen ? "app-search-open" : ""}`}>
      <button
        type="button"
        className="app-icon-btn app-search-toggle"
        onClick={handleToggleClick}
        aria-label="Search"
      >
        {/* Icona "search-outline" da Ionicons (ionic.io/ionicons, MIT license) */}
        <svg viewBox="0 0 512 512" width="20" height="20" aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            strokeMiterlimit="10"
            strokeWidth="32"
            d="M221.09,64A157.09,157.09,0,1,0,378.18,221.09,157.1,157.1,0,0,0,221.09,64Z"
          />
          <path
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeMiterlimit="10"
            strokeWidth="32"
            d="M338.29,338.29,448,448"
          />
        </svg>
      </button>
      <Form.Control
        type="search"
        placeholder="Titles, people, genres"
        value={searchTerm}
        onChange={handleChange}
        className="app-search-input"
      />
    </Form>
  );
}

export default SearchBar;
