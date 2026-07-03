import { Container, Row, Col } from "react-bootstrap";
import "./Footer.css";

const linkColumns = [
  ["Audio and Subtitles", "Media Center", "Privacy", "Contact us"],
  ["Audio Description", "Investor Relations", "Legal Notices"],
  ["Help Center", "Jobs", "Cookie Preferences"],
  ["Gift Cards", "Terms of Use", "Corporate Information"],
];

const socialLinks = ["Facebook", "Instagram", "Twitter", "YouTube"];

function Footer() {
  const handleVoidClick = (event) => {
    event.preventDefault();
  };

  return (
    <footer className="app-footer">
      <Container>
        <div className="app-footer-social">
          {socialLinks.map((label) => (
            <a key={label} href="#" onClick={handleVoidClick}>
              {label}
            </a>
          ))}
        </div>

        <Row className="app-footer-links">
          {linkColumns.map((column, index) => (
            <Col xs={6} md={3} key={index} className="app-footer-column">
              {column.map((link) => (
                <a key={link} href="#" onClick={handleVoidClick}>
                  {link}
                </a>
              ))}
            </Col>
          ))}
        </Row>

        <button type="button" className="app-footer-service-code">
          Service Code
        </button>

        <p className="app-footer-copyright">© 1997-2026 Netflix, Inc.</p>
      </Container>
    </footer>
  );
}

export default Footer;
