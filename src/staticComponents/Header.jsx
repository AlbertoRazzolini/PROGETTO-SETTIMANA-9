import { Component } from "react";
import { Container, Navbar, Nav } from "react-bootstrap";
import SearchBar from "./SearchBar.jsx";
import "./Header.css";

class Header extends Component {
  handleLogoClick = (event) => {
    event.preventDefault();
    this.props.setSearchTerm("");
  };

  handleVoidClick = (event) => {
    event.preventDefault();
  };

  render() {
    const { searchTerm, setSearchTerm } = this.props;

    return (
      <Navbar expand="lg" variant="dark" className="app-header" fixed="top">
        <Container fluid className="app-header-container">
          <Navbar.Brand
            href="#"
            onClick={this.handleLogoClick}
            className="app-logo"
          >
            NETFLIX
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-nav-links" />

          <Navbar.Collapse id="main-nav-links">
            <Nav className="app-nav">
              <Nav.Link href="#" onClick={this.handleVoidClick}>
                Home
              </Nav.Link>
              <Nav.Link href="#" onClick={this.handleVoidClick}>
                TV Shows
              </Nav.Link>
              <Nav.Link href="#" onClick={this.handleVoidClick}>
                Movies
              </Nav.Link>
              <Nav.Link href="#" onClick={this.handleVoidClick}>
                New &amp; Popular
              </Nav.Link>
              <Nav.Link href="#" onClick={this.handleVoidClick}>
                My List
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>

          <Nav className="app-nav-right">
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            <Nav.Link
              href="#"
              onClick={this.handleVoidClick}
              className="app-kids"
            >
              KIDS
            </Nav.Link>

            <Nav.Link
              href="#"
              onClick={this.handleVoidClick}
              className="app-icon-link"
              aria-label="Notifications"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"
                />
              </svg>
            </Nav.Link>

            <Nav.Link
              href="#"
              onClick={this.handleVoidClick}
              className="app-icon-link"
              aria-label="Account"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" fill="#E50914" />
                <circle cx="12" cy="10" r="3.2" fill="#fff" />
                <path fill="#fff" d="M6 18c0-3 3-4.5 6-4.5s6 1.5 6 4.5" />
              </svg>
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    );
  }
}

export default Header;
