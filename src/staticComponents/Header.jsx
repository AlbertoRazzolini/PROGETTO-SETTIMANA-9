import { Container, Navbar, Nav } from "react-bootstrap";
import SearchBar from "./SearchBar.jsx";
import "./Header.css";

function Header({ searchTerm, setSearchTerm }) {
  const handleLogoClick = (event) => {
    event.preventDefault();
    setSearchTerm("");
  };

  const handleVoidClick = (event) => {
    event.preventDefault();
  };

  return (
      <Navbar expand="lg" variant="dark" className="app-header" fixed="top">
        <Container fluid className="app-header-container">
          <Navbar.Brand
            href="#"
            onClick={handleLogoClick}
            className="app-logo"
          >
            NETFLIX
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-nav-links" />

          <Navbar.Collapse id="main-nav-links">
            <Nav className="app-nav">
              <Nav.Link
                href="#"
                onClick={handleVoidClick}
                className="app-nav-link-home"
              >
                {/* Icona "home-outline" da Ionicons (ionic.io/ionicons, MIT license) */}
                <svg viewBox="0 0 512 512" width="18" height="18" aria-hidden="true">
                  <path
                    d="M80,212V416a48,48,0,0,0,48,48h80V328a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24V464h80a48,48,0,0,0,48-48V212"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="32"
                  />
                  <path
                    d="M480,256,266.89,52c-5-5.28-16.69-5.34-21.78,0L32,256"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="32"
                  />
                  <path
                    d="M400,179V64a16,16,0,0,0-16-16H344a16,16,0,0,0-16,16v51"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="32"
                  />
                </svg>
                Home
              </Nav.Link>
              <Nav.Link href="#" onClick={handleVoidClick}>
                TV Shows
              </Nav.Link>
              <Nav.Link href="#" onClick={handleVoidClick}>
                Movies
              </Nav.Link>
              <Nav.Link href="#" onClick={handleVoidClick}>
                New &amp; Popular
              </Nav.Link>
              <Nav.Link href="#" onClick={handleVoidClick}>
                My List
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>

          <Nav className="app-nav-right">
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            <Nav.Link
              href="#"
              onClick={handleVoidClick}
              className="app-kids"
            >
              KIDS
            </Nav.Link>

            <Nav.Link
              href="#"
              onClick={handleVoidClick}
              className="app-icon-link"
              aria-label="Notifications"
            >
              {/* Icona "notifications-outline" da Ionicons (ionic.io/ionicons, MIT license) */}
              <svg viewBox="0 0 512 512" width="20" height="20" aria-hidden="true">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="32"
                  d="M427.68,351.43C402,320,383.87,304,383.87,217.35,383.87,138,343.35,109.73,310,96c-4.43-1.82-8.6-6-9.95-10.55C294.2,65.54,277.8,48,256,48S217.79,65.55,212,85.47c-1.35,4.6-5.52,8.71-9.95,10.53-33.39,13.75-73.87,41.92-73.87,121.35C128.13,304,110,320,84.32,351.43,73.68,364.45,83,384,101.61,384H410.49C429,384,438.26,364.39,427.68,351.43Z"
                />
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="32"
                  d="M320,384v16a64,64,0,0,1-128,0V384"
                />
              </svg>
            </Nav.Link>

            <Nav.Link
              href="#"
              onClick={handleVoidClick}
              className="app-icon-link"
              aria-label="Account"
            >
              {/* Icona "person-circle-outline" da Ionicons (ionic.io/ionicons, MIT license) */}
              <svg viewBox="0 0 512 512" width="20" height="20" aria-hidden="true" fill="currentColor">
                <path d="M258.9,48C141.92,46.42,46.42,141.92,48,258.9,49.56,371.09,140.91,462.44,253.1,464c117,1.6,212.48-93.9,210.88-210.88C462.44,140.91,371.09,49.56,258.9,48ZM385.32,375.25a4,4,0,0,1-6.14-.32,124.27,124.27,0,0,0-32.35-29.59C321.37,329,289.11,320,256,320s-65.37,9-90.83,25.34a124.24,124.24,0,0,0-32.35,29.58,4,4,0,0,1-6.14.32A175.32,175.32,0,0,1,80,259C78.37,161.69,158.22,80.24,255.57,80S432,158.81,432,256A175.32,175.32,0,0,1,385.32,375.25Z" />
                <path d="M256,144c-19.72,0-37.55,7.39-50.22,20.82s-19,32-17.57,51.93C191.11,256,221.52,288,256,288s64.83-32,67.79-71.24c1.48-19.74-4.8-38.14-17.68-51.82C293.39,151.44,275.59,144,256,144Z" />
              </svg>
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
  );
}

export default Header;
