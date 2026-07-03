import { Component } from "react";
import { Form } from "react-bootstrap";
import "./SearchBar.css";

class SearchBar extends Component {
  state = {
    searchOpen: false,
  };

  handleToggleClick = () => {
    this.setState((prevState) => ({ searchOpen: !prevState.searchOpen }));
  };

  handleChange = (event) => {
    this.props.setSearchTerm(event.target.value);
  };

  render() {
    const { searchTerm } = this.props;
    const { searchOpen } = this.state;

    return (
      <Form className={`app-search ${searchOpen ? "app-search-open" : ""}`}>
        <button
          type="button"
          className="app-icon-btn app-search-toggle"
          onClick={this.handleToggleClick}
          aria-label="Search"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              d="M15.5 15.5 21 21M17 10.5A6.5 6.5 0 1 1 4 10.5a6.5 6.5 0 0 1 13 0Z"
            />
          </svg>
        </button>
        <Form.Control
          type="search"
          placeholder="Titles, people, genres"
          value={searchTerm}
          onChange={this.handleChange}
          className="app-search-input"
        />
      </Form>
    );
  }
}

export default SearchBar;
